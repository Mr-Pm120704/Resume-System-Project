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
  const token =
    useSelector((state: RootState) => state.auth.token) ||
    (typeof window !== "undefined" ? localStorage.getItem("token") : null);

  const [healthData, setHealthData] = useState<HealthData>({
    healthScore: 0,
    suggestions: []
  });
  const [achievements, setAchievements] = useState<AchievementType[]>([]);
  const [feedbacks, setFeedbacks] = useState<FeedbackType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (typeof token === "undefined") return;
    if (!token) {
      router.replace("/login");
      return;
    }
    const s = io(process.env.REACT_APP_API_URL || "http://localhost:5000/api");
    setSocket(s);
    s.emit("join", "USER_ID_HERE");
    s.on("achievementAdded", (achievement: AchievementType) => setAchievements((prev) => [achievement, ...prev]));
    s.on("feedbackAdded", (feedback: FeedbackType) => setFeedbacks((prev) => [feedback, ...prev]));
    return () => {
      s.disconnect();
    };
  }, [token, router]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const authHeader = { headers: { Authorization: `Bearer ${token}` } };

        const healthRes = await httpClient.get("/resume/health?role=Frontend Developer");
        const achievementRes = await httpClient.get("/achievements", authHeader);
        const feedbackRes = await httpClient.get("/feedback/user", authHeader);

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
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-white to-purple-100 py-10 px-4 lg:px-12 flex flex-col items-center">
      {/* Top Banner */}
      <div className="w-full max-w-7xl mx-auto bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-400 text-white p-8 rounded-3xl shadow-xl text-center mb-10 animate-fadeIn">
        <h2 className="text-4xl font-extrabold mb-2 flex justify-center items-center gap-3 tracking-wide">
          <span className="text-4xl">👋</span> Welcome Back!
        </h2>
        <p className="text-lg font-light">
          Your dashboard updates live as you achieve new milestones and receive feedback.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl mb-12 transition">
        {/* Health Meter */}
        <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center hover:shadow-2xl transition group border-t-4 border-green-400">
          <div className="mb-2">
            <span className="inline-block bg-green-100 text-green-600 rounded-full px-3 py-1 text-xl font-bold">💪</span>
          </div>
          <h2 className="text-xl font-bold mb-4 text-green-700">Resume Health</h2>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            <>
              <div className="w-full bg-gray-200 rounded-lg h-4 mb-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 h-4 rounded-lg transition-all duration-700"
                  style={{ width: `${healthData.healthScore}%` }}
                />
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="font-bold text-2xl text-green-700">{healthData.healthScore}%</span>
                <span className="text-green-600 font-semibold">score</span>
              </div>
              {healthData.suggestions.length > 0 && (
                <ul className="list-disc list-inside text-left text-sm text-gray-600 mt-2">
                  {healthData.suggestions.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl shadow-xl p-8 max-h-80 overflow-y-auto border-t-4 border-amber-400">
          <div className="mb-2">
            <span className="inline-block bg-amber-100 text-amber-600 rounded-full px-3 py-1 text-xl font-bold">🏆</span>
          </div>
          <h2 className="text-xl font-bold mb-4 text-amber-700">Achievements</h2>
          {achievements.length === 0 ? (
            <p className="text-gray-400">No achievements yet.</p>
          ) : (
            <ul className="space-y-3 text-gray-700">
              {achievements.map((a) => (
                <li key={a.id} className="shadow bg-amber-50 rounded p-3">
                  <div className="flex items-center gap-2 font-semibold">
                    {a.title}
                    {a.verified && <span className="text-green-600 text-xl">✔️</span>}
                  </div>
                  <div className="text-gray-600 text-sm">{a.description}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Feedback */}
        <div className="bg-white rounded-3xl shadow-xl p-8 max-h-80 overflow-y-auto border-t-4 border-blue-400">
          <div className="mb-2">
            <span className="inline-block bg-blue-100 text-blue-600 rounded-full px-3 py-1 text-xl font-bold">💬</span>
          </div>
          <h2 className="text-xl font-bold mb-4 text-blue-700">Feedback</h2>
          {feedbacks.length === 0 ? (
            <p className="text-gray-400">No feedback yet.</p>
          ) : (
            <ul className="space-y-3 text-gray-700">
              {feedbacks.map((f) => (
                <li key={f.id} className="shadow bg-blue-50 rounded p-3">
                  <div className="flex items-center gap-3 font-semibold">
                    <span>{f.from}</span>
                    <span className="text-gray-400 text-xs">{new Date(f.date).toLocaleDateString()}</span>
                  </div>
                  <div className="text-gray-700 text-sm mt-1">{f.comment}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Resume Preview */}
        <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center border-t-4 border-indigo-400">
          <div className="mb-2">
            <span className="inline-block bg-indigo-100 text-indigo-700 rounded-full px-3 py-1 text-xl font-bold">📄</span>
          </div>
          <h2 className="text-xl font-bold mb-4 text-indigo-700">Resume Preview</h2>
          <div className="flex-1 flex items-center justify-center min-h-40 w-full border border-dashed border-indigo-300 rounded-lg bg-indigo-50 text-indigo-400 mb-3">
            Resume preview coming soon!
          </div>
          <button
            className="text-indigo-700 mt-2 hover:underline text-sm font-semibold"
            onClick={() => router.push("/resume")}
          >
            Edit Resume &rarr;
          </button>
        </div>
      </div>

      {/* Resume Editor Section */}
      <section className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-10 mb-20 border border-indigo-100 animate-fadeIn">
        <h2 className="text-2xl font-bold mb-8 text-slate-700 flex items-center gap-2">
          <span>📝</span> Edit Your Resume
        </h2>
        <ResumeEditor />
      </section>

      <footer className="text-gray-400 text-xs pt-10 w-full text-center">
        &copy; {new Date().getFullYear()} Resume System. All rights reserved.
      </footer>
    </div>
  );
}
