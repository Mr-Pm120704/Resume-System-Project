"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { logout } from "../store/userSlice";

interface ResumeUpdate {
  id?: string;
  name?: string;
  timestamp?: string;
  [key: string]: any;
}

export default function Home() {
  const router = useRouter();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);

  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const s = io(process.env.REACT_APP_API_URL || "http://localhost:5000/api");
    setSocket(s);
    return () => s.disconnect();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-10 px-4">
      {/* Header */}
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide drop-shadow-sm">
          Resume Dashboard
        </h1>
        <div>
          {!token ? (
            <button
              onClick={() => router.push("/login")}
              className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Login
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {/* Main Content - Resume System Showcase */}
      <main className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Section: Hero Text */}
        <section className="flex flex-col justify-center space-y-6">
          <h2 className="text-4xl font-extrabold text-gray-800 leading-tight">
            Build an Outstanding <span className="text-blue-600">Resume</span> with Ease
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Empower your career journey with our {""}
            <span className="font-semibold">AI-powered Resume Builder</span>.
            Get personalized skill suggestions, instant summaries, and resume formatting that recruiters love.
          </p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✔</span> Real-time editing with cloud autosave.
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✔</span> Tailored summaries with AI support.
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✔</span> Download-ready and fully ATS-friendly.
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✔</span> Collaboration features for teams and mentors.
            </li>
          </ul>

          <div className="mt-4 flex gap-4">
            <button
              onClick={() => router.push("/resume")}
              className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 text-white px-6 py-3 rounded-lg font-bold shadow hover:brightness-110 transition-transform transform hover:scale-105"
            >
              Create Resume
            </button>
            <button
              onClick={() => router.push("/ai-tools")}
              className="px-6 py-3 border-2 border-indigo-400 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition"
            >
              Try AI Tools
            </button>
          </div>
        </section>

        {/* Right Section: Resume System Image */}
        <section className="relative flex justify-center items-center">
          <div className="relative bg-white rounded-3xl shadow-lg p-4 border border-gray-200 hover:shadow-2xl transition-all">
            <img
              src="https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/439fc531-e4d5-599e-ba7a-6c89aac07d6d/252fed74-211e-5c18-9821-778c531a2a74.jpg"
              alt="Online Resume Builder UI"
              className="rounded-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md">
            Live Updates
          </div>
        </section>
      </main>

      {/* Feature Spotlight Section */}
      <section className="max-w-6xl mx-auto mt-20 bg-white rounded-3xl shadow-lg p-10">
        <h3 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Why Professionals Love This Resume Builder 🚀
        </h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition">
            <h4 className="font-bold text-gray-800 mb-2">AI-Generated Summaries</h4>
            <p className="text-gray-600 text-sm">
              Stand out with personalized summaries written by AI trained on top recruiter's preferences.
            </p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition">
            <h4 className="font-bold text-gray-800 mb-2">Instant Skill Suggestions</h4>
            <p className="text-gray-600 text-sm">
              Never miss an important skill - our AI scans your experience and fills gaps intelligently.
            </p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition">
            <h4 className="font-bold text-gray-800 mb-2">Visual Customization</h4>
            <p className="text-gray-600 text-sm">
              Choose from elegant templates and fonts that are recruiter-approved and ATS-optimized.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-16 text-center text-gray-400 text-xs">
        &copy; {new Date().getFullYear()} Resume System. All rights reserved.
      </footer>
    </div>
  );
}
