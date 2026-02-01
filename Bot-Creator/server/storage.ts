import { db } from "./db";
import { reputations, guildConfigs, type InsertReputation, type Reputation, type GuildConfig, type InsertGuildConfig } from "@shared/schema";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  getReputation(guildId: string, userId: string): Promise<Reputation | undefined>;
  createReputation(rep: InsertReputation): Promise<Reputation>;
  updateReputation(guildId: string, userId: string, rep: Partial<InsertReputation>): Promise<Reputation>;
  resetReputation(guildId: string, metric?: 'all' | 'notoriety' | 'heat' | 'citizenRep'): Promise<void>;
  getLeaderboard(guildId: string, metric: 'notoriety' | 'heat' | 'citizenRep', limit: number): Promise<Reputation[]>;
  getAllReputations(guildId: string): Promise<Reputation[]>;
  
  // Guild Config Methods
  getGuildConfig(guildId: string): Promise<GuildConfig | undefined>;
  updateGuildConfig(guildId: string, config: Partial<InsertGuildConfig>): Promise<GuildConfig>;
}

export class DatabaseStorage implements IStorage {
  async getReputation(guildId: string, userId: string): Promise<Reputation | undefined> {
    const [rep] = await db.select().from(reputations).where(and(eq(reputations.guildId, guildId), eq(reputations.userId, userId)));
    return rep;
  }

  async createReputation(insertRep: InsertReputation): Promise<Reputation> {
    const [rep] = await db.insert(reputations).values(insertRep).returning();
    return rep;
  }

  async updateReputation(guildId: string, userId: string, updateRep: Partial<InsertReputation>): Promise<Reputation> {
    const existing = await this.getReputation(guildId, userId);
    if (!existing) {
      return this.createReputation({
        guildId,
        userId,
        notoriety: updateRep.notoriety ?? 0,
        moderatorId: updateRep.moderatorId,
      });
    }

    const { lastUpdated, ...rest } = updateRep as any;

    const [rep] = await db.update(reputations)
      .set({ ...rest, lastUpdated: new Date() })
      .where(and(eq(reputations.guildId, guildId), eq(reputations.userId, userId)))
      .returning();
    return rep;
  }

  async resetReputation(guildId: string, metric: 'all' | 'notoriety' = 'all'): Promise<void> {
    const updates: Partial<InsertReputation> = { lastUpdated: new Date() };
    if (metric === 'all' || metric === 'notoriety') {
      updates.notoriety = 0;
    }

    await db.update(reputations)
      .set(updates)
      .where(eq(reputations.guildId, guildId));
  }

  async getLeaderboard(guildId: string, metric: 'notoriety', limit: number): Promise<Reputation[]> {
    return await db.select()
      .from(reputations)
      .where(eq(reputations.guildId, guildId))
      .orderBy(desc(reputations[metric]))
      .limit(limit);
  }

  async getAllReputations(guildId: string): Promise<Reputation[]> {
     return await db.select().from(reputations).where(eq(reputations.guildId, guildId));
  }

  async getGuildConfig(guildId: string): Promise<GuildConfig | undefined> {
    const [config] = await db.select().from(guildConfigs).where(eq(guildConfigs.guildId, guildId));
    return config;
  }

  async updateGuildConfig(guildId: string, config: Partial<InsertGuildConfig>): Promise<GuildConfig> {
    const existing = await this.getGuildConfig(guildId);
    if (!existing) {
      const [newConfig] = await db.insert(guildConfigs).values({ ...config, guildId } as InsertGuildConfig).returning();
      return newConfig;
    }

    const [updatedConfig] = await db.update(guildConfigs)
      .set({ ...config, lastUpdated: new Date() })
      .where(eq(guildConfigs.guildId, guildId))
      .returning();
    return updatedConfig;
  }
}

export const storage = new DatabaseStorage();
