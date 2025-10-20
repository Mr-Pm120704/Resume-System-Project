import { Router } from "express";
import { authenticateJWT, AuthRequest } from "../middleware/auth";
import { PrismaClient } from "../generated/prisma";
import OpenAI from "openai";

const router = Router();
const prisma = new PrismaClient();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/summary", authenticateJWT, async (req: AuthRequest, res) => {
  const { targetRole } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      include: { resumes: { include: { achievements: true } } },
    });

    if (!user) return res.status(404).json({ error: "User not found" });

    const achievementsText = user.resumes[0]?.achievements
      .map((a) => `${a.title}: ${a.description || ""}`)
      .join("\n");

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert professional resume writer." },
        {
          role: "user",
          content: `
Generate a short, engaging professional summary for this user.
Target Role: ${targetRole}
Achievements: ${achievementsText}
        `,
        },
      ],
    });

    const aiSummary = response.choices[0].message.content;
    res.json({ summary: aiSummary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

// ✅ ADD THIS LINE
export default router;
