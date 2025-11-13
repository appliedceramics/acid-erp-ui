import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuickStatSchema, insertQuickLinkSchema, insertUserProfileSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Quick Stats routes
  app.get("/api/quick-stats", async (_req, res) => {
    try {
      const stats = await storage.getAllQuickStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quick stats" });
    }
  });

  app.post("/api/quick-stats", async (req, res) => {
    try {
      const parsed = insertQuickStatSchema.parse(req.body);
      const stat = await storage.createQuickStat(parsed);
      res.json(stat);
    } catch (error) {
      res.status(400).json({ message: "Invalid quick stat data" });
    }
  });

  app.patch("/api/quick-stats/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateSchema = insertQuickStatSchema.partial();
      const parsed = updateSchema.parse(req.body);
      const stat = await storage.updateQuickStat(id, parsed);
      if (!stat) {
        return res.status(404).json({ message: "Quick stat not found" });
      }
      res.json(stat);
    } catch (error) {
      res.status(400).json({ message: "Failed to update quick stat" });
    }
  });

  app.delete("/api/quick-stats/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteQuickStat(id);
      if (!success) {
        return res.status(404).json({ message: "Quick stat not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete quick stat" });
    }
  });

  app.post("/api/quick-stats/reorder", async (req, res) => {
    try {
      const { ids } = req.body as { ids: string[] };
      const stats = await storage.reorderQuickStats(ids);
      res.json(stats);
    } catch (error) {
      res.status(400).json({ message: "Failed to reorder quick stats" });
    }
  });

  // Quick Links routes
  app.get("/api/quick-links", async (_req, res) => {
    try {
      const links = await storage.getAllQuickLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quick links" });
    }
  });

  app.post("/api/quick-links", async (req, res) => {
    try {
      const parsed = insertQuickLinkSchema.parse(req.body);
      const link = await storage.createQuickLink(parsed);
      res.json(link);
    } catch (error) {
      res.status(400).json({ message: "Invalid quick link data" });
    }
  });

  app.patch("/api/quick-links/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateSchema = insertQuickLinkSchema.partial();
      const parsed = updateSchema.parse(req.body);
      const link = await storage.updateQuickLink(id, parsed);
      if (!link) {
        return res.status(404).json({ message: "Quick link not found" });
      }
      res.json(link);
    } catch (error) {
      res.status(400).json({ message: "Failed to update quick link" });
    }
  });

  app.delete("/api/quick-links/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteQuickLink(id);
      if (!success) {
        return res.status(404).json({ message: "Quick link not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete quick link" });
    }
  });

  app.post("/api/quick-links/reorder", async (req, res) => {
    try {
      const { ids } = req.body as { ids: string[] };
      const links = await storage.reorderQuickLinks(ids);
      res.json(links);
    } catch (error) {
      res.status(400).json({ message: "Failed to reorder quick links" });
    }
  });

  // User Profile routes
  app.get("/api/user-profile", async (_req, res) => {
    try {
      const userId = "default-user";
      const profile = await storage.getUserProfile(userId);
      res.json(profile || null);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user profile" });
    }
  });

  app.post("/api/user-profile", async (req, res) => {
    try {
      const userId = "default-user";
      const profileData = { ...req.body, userId };
      const parsed = insertUserProfileSchema.parse(profileData);
      const profile = await storage.upsertUserProfile(parsed);
      res.json(profile);
    } catch (error) {
      res.status(400).json({ message: "Invalid user profile data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
