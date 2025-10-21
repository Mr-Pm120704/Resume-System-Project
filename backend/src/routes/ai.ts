import { Router } from "express";
import { PrismaClient } from "../generated/prisma";
import OpenAI from "openai";

const router = Router();
const prisma = new PrismaClient();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * ✅ GET /api/ai/skills
 * Returns a mocked list of AI skill suggestions for a given resumeId
 */
router.get("/skills", async (req, res) => {
  const { resumeId } = req.query;

  if (!resumeId) {
    return res.status(400).json({ message: "Missing resumeId parameter" });
  }

  console.log("📘 AI Skill request for resumeId:", resumeId);

  // Mock AI skill suggestions
  const skillSuggestions = [
    { skill: "React", confidence: 0.95 },
    { skill: "TypeScript", confidence: 0.9 },
    { skill: "Node.js", confidence: 0.87 },
    { skill: "Express.js", confidence: 0.84 },
  ];

  res.json(skillSuggestions);
});

router.post("/summary", async (req, res) => {
 const { targetRole, resumeId } = req.body;
if (!targetRole || !resumeId) {
  return res.status(400).json({ error: "Missing targetRole or resumeId in request body" });
}

  // Use mock if no API key
  if (!process.env.OPENAI_API_KEY) {
    console.warn("⚠️ No OpenAI API key found — using mock summary");
    return res.json({
      summary: `A highly motivated ${targetRole || "Software Engineer"} skilled in React, Node.js, and TypeScript.`
    });
  }
  
  try {

    console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY?.slice(0, 8)); // Don't print full key
    console.log('Requested targetRole:', targetRole);
    // Validate input
    if (!targetRole) {
      return res.status(400).json({ error: "Missing targetRole in request body" });
    }

    // You may want to use gpt-3.5-turbo if gpt-4o-mini is not available
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // Use the official name; "gpt-4o-mini" may not be public yet!
      messages: [
        { role: "system", content: "You are a professional resume writer." },
        {
          role: "user",
          content: `Generate a short, engaging summary for a ${targetRole}.`,
        },
      ],
    });

    const aiSummary = response.choices?.[0]?.message?.content;
    if (!aiSummary) throw new Error("Empty summary from OpenAI");

    res.json({ summary: aiSummary });
  } catch (error) {
    console.error("❌ AI summary error:", error);

    // Return a safe fallback summary if OpenAI fails
    res.status(200).json({
      summary: `A dedicated ${targetRole || "Software Engineer"} ready to tackle new challenges with passion and skill.`,
      error: "Failed to generate AI summary, returning fallback."
    });
  }
});

export default router;
