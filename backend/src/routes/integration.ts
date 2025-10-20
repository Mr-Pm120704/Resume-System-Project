import { Router } from "express";
import { PrismaClient } from "../generated/prisma";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const prisma = new PrismaClient();
const router = Router();

// Connect Integration (OAuth callback)
router.post("/connect", authenticateJWT, async (req: AuthRequest, res) => {
  const { provider, accessToken, refreshToken } = req.body;
  try {
    const integration = await prisma.integration.create({
      data: { provider, accessToken, refreshToken, userId: req.userId! },
    });
    res.json(integration);
  } catch (err) {
    res.status(500).json({ error: "Integration failed" });
  }
});

// List user integrations
router.get("/", authenticateJWT, async (req: AuthRequest, res) => {
  const integrations = await prisma.integration.findMany({ where: { userId: req.userId } });
  res.json(integrations);
});

export default router;
