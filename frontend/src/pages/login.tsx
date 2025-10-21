"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setCredentials } from "../store/authSlice";
import httpClient from "../services/httpClient";

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Make sure your backend returns { token, user }
      const res = await httpClient.post("/auth/login", { email, password });
      dispatch(
        setCredentials({
          token: res.data.token,
          user: res.data.user || null,
        })
      );
      console.log("Login successful, redirecting…", res.data.token);
      router.replace("/dashboard");
    } catch (err: any) {
      console.log("Login error:", err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 w-full max-w-md transition-all hover:shadow-2xl hover:border-blue-300">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-blue-700">Login</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-blue-500 text-base"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-blue-500 text-base"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white font-bold p-3 rounded-lg hover:scale-105 active:scale-100 transition transform"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* New user link */}
        <p className="mt-4 text-center text-gray-600 text-sm">
          New user?{" "}
          <a
            onClick={() => router.push("/register")}
            className="text-blue-600 font-semibold hover:underline cursor-pointer"
          >
            Register here
          </a>
        </p>

        <div className="mt-6 text-gray-400 text-xs text-center">
          &copy; {new Date().getFullYear()} Resume System
        </div>
      </div>
    </div>
  );
}
