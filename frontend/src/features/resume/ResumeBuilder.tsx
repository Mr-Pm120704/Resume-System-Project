"use client";

import { useState, useEffect } from "react";
import httpClient from "@/services/httpClient";
import { ResumeType, ResumeSection, SkillSuggestion } from "@/types/resume";
import ResumePreview from "./ResumePreview";
import SkillSuggestions from "./SkillSuggestions";
import { useSocket } from "@/hooks/useSocket";

export default function ResumeBuilder() {

  const defaultResume: ResumeType = {
  id: "sample-1",
  sections: [
    { id: "summary-1", type: "summary", title: "Summary", content: "Motivated frontend developer with 3+ years of experience building React applications." },
    { id: "skill-1", type: "skill", title: "Skills", content: "JavaScript, TypeScript, React, Next.js, Tailwind CSS" },
    { id: "experience-1", type: "experience", title: "Experience", content: "Frontend Developer at XYZ Corp (2021-2024)\n- Built reusable React components\n- Optimized performance and accessibility" },
    { id: "education-1", type: "education", title: "Education", content: "B.Sc. in Computer Science, ABC University" }
  ],
  skillSuggestions: [
    { id: "skill-1", skill: "GraphQL" },
    { id: "skill-2", skill: "Redux" },
    { id: "skill-3", skill: "Node.js" }
  ],
  healthScore: 85
};


  const [resume, setResume] = useState<ResumeType>(defaultResume);
  const [loading, setLoading] = useState(false);
  const [targetRole, setTargetRole] = useState("");
  const socket = useSocket();

  // Fetch resume + AI skill suggestions
  useEffect(() => {
  const fetchResume = async () => {
    setLoading(true);
    try {
      const res = await httpClient.get("/resume");
      if (res.data) {
        const aiSuggestions = await httpClient.get<SkillSuggestion[]>(
          `/ai/skills?resumeId=${res.data.id}`
        );
        setResume({ ...res.data, skillSuggestions: aiSuggestions.data });
      }
    } catch (err) {
      console.error("Failed to fetch resume, using default:", err);
      // defaultResume remains
    } finally {
      setLoading(false);
    }
  };

  fetchResume();
}, []);
  // Real-time updates via Socket.IO
  useEffect(() => {
    if (!socket) return;
    socket.on("resumeUpdated", (data: ResumeType) => {
      if (data.id === resume.id) setResume(data);
    });
    return () => {
      socket.off("resumeUpdated");
    };
  }, [socket, resume.id]);

  const updateSection = (id: string, content: string) => {
    const updatedResume = {
      ...resume,
      sections: resume.sections.map((s) => (s.id === id ? { ...s, content } : s)),
    };
    setResume(updatedResume);
    socket?.emit("updateResume", { type: "resume", data: updatedResume });
  };

  const addSkill = (skill: string) => {
    const skillsSection = resume.sections.find((s) => s.type === "skill");
    if (!skillsSection) return;
    const updatedContent = skillsSection.content
      ? `${skillsSection.content}, ${skill}`
      : skill;
    updateSection(skillsSection.id, updatedContent);
  };

  const generateAISummary = async () => {
    if (!targetRole) return alert("Please enter a target role");
    try {
      const res = await httpClient.post("/ai/summary", {
        resumeId: resume.id,
        targetRole,
      });
      const summarySection = resume.sections.find((s) => s.type === "summary");
      if (summarySection) updateSection(summarySection.id, res.data.summary);
    } catch (err) {
      console.error("Failed to generate AI summary:", err);
      alert("Failed to generate AI summary");
    }
  };

  if (loading) return <p>Loading Resume...</p>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-xl font-bold mb-4">Edit Resume</h2>

        <input
          type="text"
          placeholder="Enter target role (e.g. Frontend Developer)"
          className="border p-2 w-full mb-2 rounded"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
        />
        <button
          onClick={generateAISummary}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Generate AI Summary
        </button>

        <SkillSuggestions suggestions={resume.skillSuggestions || []} onAddSkill={addSkill} />

        {resume.sections.map((section: ResumeSection) => (
          <div key={section.id} className="mb-4">
            <label className="font-semibold block mb-1">{section.title || section.type}</label>
            <textarea
              className="w-full border rounded p-2"
              value={section.content}
              onChange={(e) => updateSection(section.id, e.target.value)}
            />
          </div>
        ))}

        {resume.healthScore !== undefined && (
          <p className="mt-4 font-semibold text-gray-700">Resume Health: {resume.healthScore}%</p>
        )}
      </div>

      <ResumePreview resume={resume} />
    </div>
  );
}
