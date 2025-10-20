"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { io, Socket } from "socket.io-client";
import httpClient from "@/services/httpClient";
import ResumeEditor from "@/features/resume/ResumeEditor";
import { RootState } from "@/store";
import { AchievementType, FeedbackType } from "@/types/resume";

type HealthData = {
  healthScore: number;
  suggestions: string[];
};

export default function Dashboard() {
  const router = useRouter();
  const token = useSelector((state: RootState) => state.auth.token);

  const [healthData, setHealthData] = useState<HealthData>({ healthScore: 0, suggestions: [] });
  const [achievements, setAchievements] = useState<AchievementType[]>([]);
  const [feedbacks, setFeedbacks] = useState<FeedbackType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [socket, setSocket] = useState<Socket | null>(null);

  // Initialize Socket.IO for real-time updates
  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    const s = io(process.env.REACT_APP_API_URL || "http://localhost:5000");
    setSocket(s);

    // Join user-specific room
    s.emit("join", "USER_ID_HERE");

    // Listen for real-time achievements & feedbacks
    s.on("achievementAdded", (achievement: AchievementType) => setAchievements((prev) => [achievement, ...prev]));
    s.on("feedbackAdded", (feedback: FeedbackType) => setFeedbacks((prev) => [feedback, ...prev]));

    return () => {
      s.disconnect();
    };
  }, [token, router]);

  // Fetch initial dashboard data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const healthRes = await httpClient.get("/api/resume/health?role=Frontend Developer");
        const achievementRes = await httpClient.get("/api/achievements");
        const feedbackRes = await httpClient.get("/api/feedback/user");

        setHealthData({
          healthScore: healthRes.data.healthScore,
          suggestions: healthRes.data.suggestions,
        });
        setAchievements(achievementRes.data);
        setFeedbacks(feedbackRes.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-400 to-indigo-600 text-white p-4 rounded-lg shadow-md text-center">
        <h2 className="text-xl font-bold">Welcome Back!</h2>
        <p className="text-sm">Your dashboard updates in real-time as you achieve new milestones.</p>
      </div>

      {/* Top Row: Health, Achievements, Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Meter */}
        <div className="p-6 bg-white rounded-lg shadow-md transition-all duration-500">
          <h2 className="text-xl font-bold mb-3">Resume Health</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <div className="w-full bg-gray-200 rounded h-4 mb-3">
                <div
                  className="bg-green-500 h-4 rounded transition-all duration-500"
                  style={{ width: `${healthData.healthScore}%` }}
                />
              </div>
              <p className="font-semibold mb-2">{healthData.healthScore}%</p>
              {healthData.suggestions.length > 0 && (
                <ul className="list-disc list-inside text-gray-700">
                  {healthData.suggestions.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {/* Achievements */}
        <div className="p-6 bg-white rounded-lg shadow-md max-h-96 overflow-y-auto">
          <h2 className="text-xl font-bold mb-3">Achievements</h2>
          {achievements.length === 0 ? (
            <p>No achievements yet.</p>
          ) : (
            <ul className="list-disc list-inside text-gray-700">
              {achievements.map((a) => (
                <li key={a.id} className="mb-2">
                  <span className="font-semibold">{a.title}</span> - {a.description}{" "}
                  {a.verified && <span className="text-green-600 font-bold">✔️</span>}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Feedback */}
        <div className="p-6 bg-white rounded-lg shadow-md max-h-96 overflow-y-auto">
          <h2 className="text-xl font-bold mb-3">Feedback</h2>
          {feedbacks.length === 0 ? (
            <p>No feedback yet.</p>
          ) : (
            <ul className="list-disc list-inside text-gray-700">
              {feedbacks.map((f) => (
                <li key={f.id} className="mb-2">
                  <span className="font-semibold">{f.from}</span>: {f.comment}{" "}
                  <span className="text-gray-500 text-sm">({new Date(f.date).toLocaleDateString()})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Resume Editor */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md">
        <ResumeEditor />
      </div>
    </div>
  );
}
