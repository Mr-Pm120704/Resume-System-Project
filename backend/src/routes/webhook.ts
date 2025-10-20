import express from "express";
import { PrismaClient } from "../generated/prisma";
import { Server } from "socket.io";
import { Request } from "express";

const prisma = new PrismaClient();

export default (io: Server) => {
  const router = express.Router();

  // Extend Express Request to include userId
  interface RequestWithUserId extends Request {
    userId?: string;
  }

  // Webhook endpoint for external platforms (GitHub, Coursera, Hackathon)
  router.post("/achievement/:platform", async (req: RequestWithUserId, res) => {
  const { platform } = req.params;
  const { userId, title, type, url, description, resumeId, skillIds } = req.body;

  try {
    const achievement = await prisma.achievement.create({
      data: {
        title,
        description: description || "",
        type,
        url,
        platform,
        resumeId,
        skills: { connect: skillIds?.map((id: string) => ({ id })) || [] },
        resume: { connect: { id: resumeId } },
      },
      include: { skills: true },
    });

    // Emit real-time update only to the specific user
    if (req.userId) {
      io.to(req.userId).emit("achievementAdded", achievement);
    } else {
      console.warn("User ID is undefined, cannot emit achievementAdded");
    }

    res.status(200).json({ success: true, achievement });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process webhook" });
  }
});

  return router;
};
