import express from "express";
import { PrismaClient } from "../generated/prisma";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const router = express.Router();
const prisma = new PrismaClient();

// Increment resume view
router.post("/view", authenticateJWT, async (req: AuthRequest, res) => {
  if (!req.userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    let analytics = await prisma.analytics.findFirst({
      where: { userId: req.userId },
    });

    if (!analytics) {
      analytics = await prisma.analytics.create({
        data: { userId: req.userId, resumeViews: 1, resumeUpdates: 0 },
      });
    } else {
      analytics = await prisma.analytics.update({
        where: { id: analytics.id },
        data: { resumeViews: { increment: 1 }, lastUpdated: new Date() },
      });
    }

    res.json(analytics);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update analytics" });
  }
});

// Increment resume update
router.post("/update", authenticateJWT, async (req: AuthRequest, res) => {
  if (!req.userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    let analytics = await prisma.analytics.findFirst({
      where: { userId: req.userId },
    });

    if (!analytics) {
      analytics = await prisma.analytics.create({
        data: { userId: req.userId, resumeViews: 0, resumeUpdates: 1 },
      });
    } else {
      analytics = await prisma.analytics.update({
        where: { id: analytics.id },
        data: { resumeUpdates: { increment: 1 }, lastUpdated: new Date() },
      });
    }

    res.json(analytics);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update analytics" });
  }
});

// Get user analytics
router.get("/user", authenticateJWT, async (req: AuthRequest, res) => {
  if (!req.userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    const analytics = await prisma.analytics.findFirst({
      where: { userId: req.userId },
    });
    res.json(analytics);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;
