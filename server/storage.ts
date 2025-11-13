import { users, quickStats, type User, type InsertUser, type QuickStat, type InsertQuickStat } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllQuickStats(): Promise<QuickStat[]>;
  getQuickStat(id: string): Promise<QuickStat | undefined>;
  createQuickStat(stat: InsertQuickStat): Promise<QuickStat>;
  updateQuickStat(id: string, stat: Partial<InsertQuickStat>): Promise<QuickStat | undefined>;
  deleteQuickStat(id: string): Promise<boolean>;
  reorderQuickStats(ids: string[]): Promise<QuickStat[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllQuickStats(): Promise<QuickStat[]> {
    const stats = await db.select().from(quickStats).orderBy(quickStats.order);
    return stats;
  }

  async getQuickStat(id: string): Promise<QuickStat | undefined> {
    const [stat] = await db.select().from(quickStats).where(eq(quickStats.id, id));
    return stat || undefined;
  }

  async createQuickStat(insertStat: InsertQuickStat): Promise<QuickStat> {
    const [stat] = await db
      .insert(quickStats)
      .values(insertStat)
      .returning();
    return stat;
  }

  async updateQuickStat(id: string, updates: Partial<InsertQuickStat>): Promise<QuickStat | undefined> {
    const [updated] = await db
      .update(quickStats)
      .set(updates)
      .where(eq(quickStats.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteQuickStat(id: string): Promise<boolean> {
    const result = await db.delete(quickStats).where(eq(quickStats.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async reorderQuickStats(ids: string[]): Promise<QuickStat[]> {
    for (let i = 0; i < ids.length; i++) {
      await db
        .update(quickStats)
        .set({ order: i })
        .where(eq(quickStats.id, ids[i]));
    }
    return this.getAllQuickStats();
  }
}

export const storage = new DatabaseStorage();
