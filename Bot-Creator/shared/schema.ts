import { pgTable, text, serial, integer, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const reputations = pgTable("reputations", {
  id: serial("id").primaryKey(),
  guildId: text("guild_id").notNull(),
  userId: text("user_id").notNull(),
  notoriety: integer("notoriety").default(0).notNull(),
  lastUpdated: timestamp("last_updated").defaultNow(),
  moderatorId: text("moderator_id"),
}, (t) => ({
  guildUserIdx: uniqueIndex("guild_user_idx").on(t.guildId, t.userId),
}));

export const guildConfigs = pgTable("guild_configs", {
  guildId: text("guild_id").primaryKey(),
  pointManagerRoleId: text("point_manager_role_id"),
  adminManagerRoleId: text("admin_manager_role_id"),
  logChannelId: text("log_channel_id"),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const insertReputationSchema = createInsertSchema(reputations).omit({ 
  id: true, 
  lastUpdated: true 
});

export const insertGuildConfigSchema = createInsertSchema(guildConfigs).omit({
  lastUpdated: true
});

export type Reputation = typeof reputations.$inferSelect;
export type InsertReputation = z.infer<typeof insertReputationSchema>;
export type GuildConfig = typeof guildConfigs.$inferSelect;
export type InsertGuildConfig = z.infer<typeof insertGuildConfigSchema>;
