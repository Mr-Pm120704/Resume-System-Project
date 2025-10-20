import express from "express";
import { PrismaClient } from "../generated/prisma";
import { AuthRequest, authenticateJWT } from "../middleware/auth";
import { Server } from "socket.io";

export default function achievementRouter(io: Server) {
  const router = express.Router();
  const prisma = new PrismaClient();

  // GET all achievements for the logged-in user
  router.get("/", authenticateJWT, async (req: AuthRequest, res) => {
    try {
      const achievements = await prisma.achievement.findMany({
        where: { resume: { userId: req.userId } },
        include: { skills: true },
        orderBy: { createdAt: "desc" },
      });
      res.json(achievements);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  // POST add achievement manually
  router.post("/add", authenticateJWT, async (req: AuthRequest, res) => {
    const { title, description, type, url, platform, resumeId, skillIds } = req.body;

    try {
      const achievement = await prisma.achievement.create({
        data: {
          title,
          description,
          type,
          url,
          platform,
          resumeId,
          skills: { connect: skillIds?.map((id: string) => ({ id })) || [] },
        },
        include: { skills: true },
      });

      // Emit real-time update to the specific user
         if (req.userId) {
      io.to(req.userId).emit("achievementAdded", achievement);
    } else {
      console.warn("User ID is undefined, cannot emit achievementAdded");
    }

      res.json(achievement);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to add achievement" });
    }
  });

  return router;
}
