import { users, quickStats, quickLinks, userProfiles, type User, type InsertUser, type QuickStat, type InsertQuickStat, type QuickLink, type InsertQuickLink, type UserProfile, type InsertUserProfile } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  upsertUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  
  getAllQuickStats(): Promise<QuickStat[]>;
  getQuickStat(id: string): Promise<QuickStat | undefined>;
  createQuickStat(stat: InsertQuickStat): Promise<QuickStat>;
  updateQuickStat(id: string, stat: Partial<InsertQuickStat>): Promise<QuickStat | undefined>;
  deleteQuickStat(id: string): Promise<boolean>;
  reorderQuickStats(ids: string[]): Promise<QuickStat[]>;
  
  getAllQuickLinks(): Promise<QuickLink[]>;
  getQuickLink(id: string): Promise<QuickLink | undefined>;
  createQuickLink(link: InsertQuickLink): Promise<QuickLink>;
  updateQuickLink(id: string, link: Partial<InsertQuickLink>): Promise<QuickLink | undefined>;
  deleteQuickLink(id: string): Promise<boolean>;
  reorderQuickLinks(ids: string[]): Promise<QuickLink[]>;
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

  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile || undefined;
  }

  async upsertUserProfile(profile: InsertUserProfile): Promise<UserProfile> {
    const existing = await this.getUserProfile(profile.userId);
    
    if (existing) {
      const [updated] = await db
        .update(userProfiles)
        .set(profile)
        .where(eq(userProfiles.userId, profile.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userProfiles)
        .values(profile)
        .returning();
      return created;
    }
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

  async getAllQuickLinks(): Promise<QuickLink[]> {
    const links = await db.select().from(quickLinks).orderBy(quickLinks.order);
    return links;
  }

  async getQuickLink(id: string): Promise<QuickLink | undefined> {
    const [link] = await db.select().from(quickLinks).where(eq(quickLinks.id, id));
    return link || undefined;
  }

  async createQuickLink(insertLink: InsertQuickLink): Promise<QuickLink> {
    const [link] = await db
      .insert(quickLinks)
      .values(insertLink)
      .returning();
    return link;
  }

  async updateQuickLink(id: string, updates: Partial<InsertQuickLink>): Promise<QuickLink | undefined> {
    const [updated] = await db
      .update(quickLinks)
      .set(updates)
      .where(eq(quickLinks.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteQuickLink(id: string): Promise<boolean> {
    const result = await db.delete(quickLinks).where(eq(quickLinks.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async reorderQuickLinks(ids: string[]): Promise<QuickLink[]> {
    for (let i = 0; i < ids.length; i++) {
      await db
        .update(quickLinks)
        .set({ order: i })
        .where(eq(quickLinks.id, ids[i]));
    }
    return this.getAllQuickLinks();
  }
}

export const storage = new DatabaseStorage();
