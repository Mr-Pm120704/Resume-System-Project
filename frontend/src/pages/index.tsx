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

  const [updates, setUpdates] = useState<ResumeUpdate[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  // Initialize Socket.IO
  useEffect(() => {
    const s = io(process.env.REACT_APP_API_URL || "http://localhost:5000");
    setSocket(s);

    s.on("resumeUpdated", (data: ResumeUpdate) => {
      setUpdates((prev) => [...prev, data]);
    });

    return () => s.disconnect();
  }, []);

  const sendUpdate = () => {
    if (!socket) return;
    const data = { name: "John Doe", timestamp: new Date().toISOString() };
    socket.emit("updateResume", data);
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-indigo-600 text-white">
      {/* Header with login/logout */}
      <header className="flex justify-between items-center p-6">
        <h1 className="text-2xl font-bold">Next-Gen Resume Builder</h1>
        <div>
          {!token ? (
            <button
              onClick={() => router.push("/login")}
              className="bg-white text-blue-600 font-bold px-4 py-2 rounded shadow hover:bg-gray-100 transition"
            >
              Login
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-bold px-4 py-2 rounded shadow hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="p-6 flex flex-col items-center">
        <p className="text-center mb-6 max-w-xl text-lg">
          Experience real-time resume updates, AI-powered suggestions, and verified achievements.
        </p>

        <div className="bg-white text-gray-900 rounded-lg shadow-md p-6 w-full max-w-3xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Real-Time Resume Updates</h2>
            <button
              onClick={sendUpdate}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Send Test Update
            </button>
          </div>

          <ul className="max-h-64 overflow-y-auto space-y-2">
            {updates.map((u, idx) => (
              <li key={idx} className="border-b border-gray-200 p-2 text-sm">
                {JSON.stringify(u)}
              </li>
            ))}
            {updates.length === 0 && <li>No updates yet...</li>}
          </ul>
        </div>
      </main>
    </div>
  );
}
