import express from "express";
import { PrismaClient } from "../generated/prisma";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const router = express.Router();
const prisma = new PrismaClient();

// 📝 Request verification
router.post("/request", authenticateJWT, async (req: AuthRequest, res) => {
  const { itemType, itemId, platform, proofUrl } = req.body;

  if (!req.userId) {
    return res.status(400).json({ error: "User ID is missing" });
  }

  try {
    const verification = await prisma.verification.create({
      data: {
        userId: req.userId,       // ✅ now guaranteed string
        itemType,
        itemId,
        platform,
        proofUrl: proofUrl || null, // optional in Prisma
      },
    });

    res.json(verification);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create verification request" });
  }
});


// 🧩 Update verification status
router.patch("/update/:id", async (req, res) => {
  try {
    const verification = await prisma.verification.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(verification);
  } catch (error) {
    res.status(500).json({ error: "Failed to update verification" });
  }
});

// 👤 Get user’s verification records
router.get("/user", authenticateJWT, async (req: AuthRequest, res) => {
  try {
    const verifications = await prisma.verification.findMany({
      where: { userId: req.userId },
    });
    res.json(verifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch verifications" });
  }
});

export default router;
