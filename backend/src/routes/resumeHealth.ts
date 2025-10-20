import express from "express";
import { PrismaClient } from "../generated/prisma";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/resume/health?role=Frontend Developer
router.get("/health", authenticateJWT, async (req: AuthRequest, res) => {
  const targetRole = req.query.role as string;

  try {
    // Fetch user's resume with nested achievements and skills
    const resume = await prisma.resume.findFirst({
      where: { userId: req.userId },
      include: {
        achievements: { include: { skills: true } }, // ✅ nested include for skills
      },
    });

    if (!resume) {
      return res.status(404).json({ error: "Resume not found" });
    }

    // Count achievements
    const achievementsCount = resume.achievements.length;

    // Count verified achievements
    const verifiedAchievements = resume.achievements.filter(a => a.verified).length;

    // Count total skills across all achievements
    const skillsCount = resume.achievements.reduce(
      (total, a) => total + a.skills.length,
      0
    );

    // Simple scoring formula (customizable)
    let score = 0;
    score += Math.min(achievementsCount * 10, 40); // max 40 for achievements
    score += Math.min(verifiedAchievements * 5, 30); // max 30 for verified achievements
    score += Math.min(skillsCount * 5, 30); // max 30 for skills
    score = Math.min(score, 100);

    // AI action suggestions (mock for now)
    const suggestions: string[] = [];
    if (score < 50) suggestions.push("Add more projects or achievements.");
    if (achievementsCount > 0 && verifiedAchievements / achievementsCount < 0.5)
      suggestions.push("Verify at least half of your achievements.");
    if (skillsCount < 5) suggestions.push("Add missing skills relevant to your target role.");

    res.json({
      healthScore: score,
      suggestions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to calculate resume health" });
  }
});

export default router;
