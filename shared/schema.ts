import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  profileImage: text("profile_image"),
  email: text("email"),
  altEmail: text("alt_email"),
  mobileCountryCode: text("mobile_country_code"),
  mobileNumber: text("mobile_number"),
  shortCode: text("short_code"),
});

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true,
});

export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UserProfile = typeof userProfiles.$inferSelect;

export const quickStats = pgTable("quick_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  value: integer("value").notNull(),
  trend: text("trend"),
  iconName: text("icon_name").notNull(),
  iconColor: text("icon_color").notNull(),
  gradientColor: text("gradient_color").notNull(),
  order: integer("order").notNull(),
});

export const insertQuickStatSchema = createInsertSchema(quickStats).omit({
  id: true,
});

export type InsertQuickStat = z.infer<typeof insertQuickStatSchema>;
export type QuickStat = typeof quickStats.$inferSelect;

export const quickLinks = pgTable("quick_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  iconName: text("icon_name").notNull(),
  iconColor: text("icon_color").notNull(),
  tooltip: text("tooltip"),
  url: text("url").notNull(),
  order: integer("order").notNull(),
});

export const insertQuickLinkSchema = createInsertSchema(quickLinks).omit({
  id: true,
});

export type InsertQuickLink = z.infer<typeof insertQuickLinkSchema>;
export type QuickLink = typeof quickLinks.$inferSelect;
