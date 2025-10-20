import express from "express";
import { PrismaClient } from "../generated/prisma";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Get a user's resume (for demo, returns a sample if not found)
router.get("/", async (req, res) => {
  try {
    const resume = await prisma.resume.findFirst();

    if (!resume) {
      return res.json({
        id: "sample-id",
        name: "Sample Resume",
        sections: [
          {
            title: "Experience",
            items: [{ role: "Software Engineer", company: "OpenAI", years: "2023–2025" }],
          },
          {
            title: "Education",
            items: [{ degree: "B.Tech in Computer Science", institution: "XYZ University" }],
          },
        ],
        skillSuggestions: ["React", "Node.js", "TypeScript"],
      });
    }

    res.json(resume);
  } catch (err) {
    console.error("Error fetching resume:", err);
    res.status(500).json({ error: "Failed to fetch resume" });
  }
});

export default router;
