import express from "express";
import { PrismaClient } from "../generated/prisma";

const router = express.Router();
const prisma = new PrismaClient();

/**
 * ✅ GET /api/resume
 * Returns a user's resume (sample if none in database)
 */
router.get("/", async (req, res) => {
  try {
    const resume = await prisma.resume.findFirst();

    if (!resume) {
      // Sample demo resume
      return res.json({
        id: "sample-id",
        name: "Sample Resume",
        sections: [
          {
            id: "1",
            type: "experience",
            title: "Experience",
            content: "Software Engineer at OpenAI (2023–2025)",
          },
          {
            id: "2",
            type: "education",
            title: "Education",
            content: "B.Tech in Computer Science, XYZ University",
          },
          {
            id: "3",
            type: "skills",
            title: "Skills",
            content: "React, Node.js, TypeScript",
          },
        ],
        healthScore: 90,
      });
    }

    res.json(resume);
  } catch (err) {
    console.error("Error fetching resume:", err);
    res.status(500).json({ error: "Failed to fetch resume" });
  }
});

/**
 * ✅ GET /api/resume/health
 * Returns resume health info (replace with real logic if needed)
 */
router.get("/health", async (req, res) => {
  // Optionally, use req.query.role;
  const { role } = req.query;

  // TODO: Replace static data with real computation from resume/prisma!
  res.json({
    healthScore: 86,
    suggestions: [
      "Add a professional summary section.",
      "Detail key projects for your target role.",
      role ? `Include keywords for '${role}' jobs.` : null,
    ].filter(Boolean),
  });
});

export default router;
