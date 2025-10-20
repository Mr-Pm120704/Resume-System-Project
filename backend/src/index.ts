import express from "express";
import http from "http";
import cors from "cors";
import bodyParser from "body-parser";
import { Server } from "socket.io";
import dotenv from "dotenv";

import authRouter from "./routes/auth";
import healthRouter from "./routes/health";
import webhookRouter from "./routes/webhook";
import integrationRouter from "./routes/integration";
import aiRouter from "./routes/ai";
import verificationRouter from "./routes/verification";
import achievementRouter from "./routes/achievement";
import resumeRouter from "./routes/resume"; // ✅ Import your new resumeRouter
import resumeHealthRouter from "./routes/resumeHealth";
import feedbackRouter from "./routes/feedback";
import analyticsRouter from "./routes/analytics";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Single io instance
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(
  cors()
);
app.use(
  bodyParser.json({
    verify: (req: any, res, buf) => {
      (req as any).rawBody = buf;
    },
  })
);

// Routes
app.use("/api/achievements", achievementRouter(io));
app.use("/api/feedback", feedbackRouter);
app.use("/api/analytics", analyticsRouter);

// ✅ Mount the new resume router
app.use("/api/resume", resumeRouter);

// Keep resumeHealthRouter if needed on a different path
app.use("/api/resumeHealth", resumeHealthRouter);

app.use("/api/verification", verificationRouter);
app.use("/api/health", healthRouter);
app.use("/api/ai", aiRouter);
app.use("/api/auth", authRouter);          
app.use("/api/integration", integrationRouter);
app.use("/api/webhook", webhookRouter(io)); 

// Root route
app.get("/", (req, res) => {
  res.send("Resume System Backend is running!");
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Socket.IO real-time connection
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("updateResume", (data) => {
    console.log("Resume update received:", data);
    io.emit("resumeUpdated", data); // broadcast to all clients
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
