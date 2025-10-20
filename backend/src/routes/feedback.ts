import express from "express";
import { PrismaClient } from "../generated/prisma";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const router = express.Router();
const prisma = new PrismaClient();

// Add feedback
router.post("/", authenticateJWT, async (req: AuthRequest, res) => {
  const { resumeId, section, comment, createdBy } = req.body;

  // Ensure userId exists
  if (!req.userId) {
    return res.status(401).json({ error: "Unauthorized: userId missing" });
  }

  try {
    const feedback = await prisma.feedback.create({
      data: { 
        resumeId, 
        userId: req.userId, // guaranteed to be string
        section, 
        comment, 
        createdBy 
      },
    });
    res.json(feedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add feedback" });
  }
});

// Get all feedback for user
router.get("/user", authenticateJWT, async (req: AuthRequest, res) => {
  // Ensure userId exists
  if (!req.userId) {
    return res.status(401).json({ error: "Unauthorized: userId missing" });
  }

  try {
    const feedbacks = await prisma.feedback.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch feedback" });
  }
});

export default router;
