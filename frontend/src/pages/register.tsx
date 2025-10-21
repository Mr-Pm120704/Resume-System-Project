"use client";
import { useState } from "react";
import httpClient from "@/services/httpClient";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await httpClient.post("/auth/register", form);
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-2xl border border-gray-200 w-full max-w-md transition-all hover:shadow-blue-300 hover:border-blue-300"
      >
        <h1 className="text-3xl font-extrabold mb-6 text-center text-blue-700 tracking-wide">
          🚀 Register
        </h1>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-500 text-base transition"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-500 text-base transition"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-500 text-base transition"
        />
        {error && (
          <p className="text-red-500 mb-4 text-center font-semibold">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white font-bold p-3 rounded-lg hover:scale-105 active:scale-100 transition-transform shadow-md"
        >
          Register
        </button>
        <div className="mt-6 text-gray-400 text-xs text-center">
          &copy; {new Date().getFullYear()} Resume System
        </div>
      </form>
    </div>
  );
}
