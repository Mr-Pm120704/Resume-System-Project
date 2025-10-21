"use client";

import { useState } from "react";

const mockSkills = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Team Leadership",
  "Communication",
];

export default function AiToolsPage() {
  // State for AI-generated summary
  const [roleInput, setRoleInput] = useState("");
  const [summary, setSummary] = useState("");
  // State for suggested skills
  const [skills, setSkills] = useState<string[]>([]);
  const [formatTip, setFormatTip] = useState("");

  // AI Summary mock generator
  const generateSummary = () => {
    setSummary(
      `An ambitious ${roleInput || "Software Engineer"} skilled in ${mockSkills.slice(0, 3).join(", ")} and always eager to learn and grow.`
    );
  };

  // AI Skill suggestion mock
  const suggestSkills = () => {
    setSkills([...mockSkills]);
  };

  // Resume formatting tip mock
  const randomTips = [
    "Use clear section headings and plenty of whitespace.",
    "Keep your resume to one page if possible.",
    "Highlight your measurable achievements with numbers.",
    "Choose fonts like Lato, Roboto, or Inter for readability.",
    "Save as PDF to preserve formatting.",
    "Tailor your resume for every job role."
  ];
  const generateFormatTip = () => {
    const tip = randomTips[Math.floor(Math.random() * randomTips.length)];
    setFormatTip(tip);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-indigo-50 to-purple-100 flex flex-col items-center py-12 px-2">
      {/* Header */}
      <div className="max-w-xl w-full text-center mb-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 mb-3 animate-fadeIn">
          ✨ AI Resume Toolbox
        </h1>
        <p className="text-xl font-medium text-gray-600 mb-2">Upgrade your resume in seconds using smart, interactive AI features.</p>
      </div>

      {/* Toolbox Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full mb-10">
        {/* AI Summary Generator */}
        <div className="bg-white rounded-3xl shadow-xl p-7 flex flex-col items-center hover:shadow-2xl transition group">
          <h2 className="text-xl font-bold text-blue-500 mb-3">AI Summary Generator</h2>
          <input
            type="text"
            value={roleInput}
            onChange={e => setRoleInput(e.target.value)}
            placeholder="Target Role (Designer, Team Lead...)"
            className="w-full mb-3 p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
          />
          <button
            onClick={generateSummary}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold p-3 rounded-lg hover:brightness-110"
          >
            Generate AI Summary
          </button>
          {summary && (
            <div className="mt-4 w-full rounded bg-blue-50 border text-blue-700 border-blue-200 p-4 text-sm font-medium">
              <span className="font-bold">Summary:</span> {summary}
            </div>
          )}
        </div>

        {/* AI Skill Suggestion */}
        <div className="bg-white rounded-3xl shadow-xl p-7 flex flex-col items-center hover:shadow-2xl transition group">
          <h2 className="text-xl font-bold text-green-500 mb-3">AI Skill Suggestions</h2>
          <button
            onClick={suggestSkills}
            className="w-full bg-gradient-to-r from-green-500 to-blue-400 text-white font-bold p-3 rounded-lg hover:brightness-110"
          >
            Suggest Top Skills
          </button>
          {skills.length > 0 && (
            <ul className="mt-4 w-full grid grid-cols-2 gap-2 text-gray-700 text-xs font-mono">
              {skills.map(skill => (
                <li key={skill} className="bg-green-100 px-3 py-1 rounded text-center">{skill}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Resume Formatting Tips */}
        <div className="bg-white rounded-3xl shadow-xl p-7 flex flex-col items-center hover:shadow-2xl transition group">
          <h2 className="text-xl font-bold text-purple-500 mb-3">Quick Formatting Tip</h2>
          <button
            onClick={generateFormatTip}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold p-3 rounded-lg hover:brightness-110"
          >
            Show Formatting Tip
          </button>
          {formatTip && (
            <div className="mt-4 w-full rounded bg-purple-50 border text-purple-700 border-purple-200 p-4 text-sm font-medium">
              <span className="font-bold">Tip:</span> {formatTip}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-gray-400 text-xs pt-12">
        &copy; {new Date().getFullYear()} Resume System. All rights reserved.
      </footer>
    </div>
  );
}
