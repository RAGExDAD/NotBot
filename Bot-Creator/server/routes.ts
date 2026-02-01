import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { startBot } from "./bot";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Reputation Routes
  app.get(api.reputation.leaderboard.path, async (req, res) => {
    try {
      // Parse query params using the schema
      // req.query values are strings, Zod with coerce handles it.
      // However, for optional objects, we might need to handle undefined req.query if it's empty
      const query = Object.keys(req.query).length > 0 ? req.query : {};
      
      const input = api.reputation.leaderboard.input?.parse(query) || { metric: 'notoriety', limit: 10, guildId: undefined };
      
      const targetGuildId = input.guildId || process.env.MAIN_SERVER_ID || "";
      
      if (!targetGuildId) {
        // If we are in dev and no ID set, maybe return empty list instead of error for UI stability?
        // Or just error.
        return res.status(400).json({ message: "MAIN_SERVER_ID not set and no guildId provided" });
      }

      const entries = await storage.getLeaderboard(targetGuildId, input.metric as any, input.limit);
      res.json({ entries });
    } catch (err) {
      console.error(err);
      if (err instanceof z.ZodError) {
         res.status(400).json({ message: err.errors[0].message });
      } else {
         res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.reputation.get.path, async (req, res) => {
    // Assuming we want data from MAIN_SERVER_ID for the profile view by default
    const guildId = process.env.MAIN_SERVER_ID;
    
    // For demo purposes, if no main server ID, we can't look up user
    if (!guildId) return res.status(500).json({ message: "Main Server ID not configured" });

    const rep = await storage.getReputation(guildId, req.params.userId as string);
    if (!rep) return res.status(404).json({ message: "User not found" });
    res.json(rep);
  });

  // Start the bot
  startBot();

  return httpServer;
}
