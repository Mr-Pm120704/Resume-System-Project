"use client";

import { useEffect, useState } from "react";
import { ResumeType, ResumeSection, SkillSuggestion } from "@/types/resume";
import httpClient from "@/services/httpClient";
import ResumePreview from "./ResumePreview";
import SkillSuggestions from "./SkillSuggestions";
import { useSocket } from "@/hooks/useSocket";

const ResumeEditor: React.FC = () => {
  const [resume, setResume] = useState<ResumeType>({
    targetRole: "",
    id: "",
    sections: [],
    skillSuggestions: [],
  });
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  // Fetch resume + AI suggestions
  useEffect(() => {
    const fetchResume = async () => {
      try {
        // ✅ Use relative paths, baseURL includes /api
        const res = await httpClient.get("/resume");
        const aiSuggestions = await httpClient.get<SkillSuggestion[]>(
          `/ai/skills?resumeId=${res.data.id}`
        );
        setResume({ ...res.data, skillSuggestions: aiSuggestions.data });
      } catch (err) {
        console.error("Failed to fetch resume:", err);
        alert("Unable to load your resume. Please try again later.");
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

  // Update section locally + emit to server
  const updateSection = (id: string, content: string) => {
    const updatedResume = {
      ...resume,
      sections: resume.sections.map((s) => (s.id === id ? { ...s, content } : s)),
    };
    setResume(updatedResume);
    socket?.emit("updateResume", { type: "resume", data: updatedResume });
  };

  // Add skill to skill section
  const addSkill = (skill: string) => {
    const skillsSection = resume.sections.find((s) => s.type === "skill");
    if (!skillsSection) return;
    const updatedContent = skillsSection.content
      ? `${skillsSection.content}, ${skill}`
      : skill;
    updateSection(skillsSection.id, updatedContent);
  };

  // Generate AI Summary
  const generateAISummary = async () => {
    if (!resume.id) return; // Prevent API call if resume ID is empty
    try {
      const role = resume.targetRole || "Software Engineer";
      const res = await httpClient.post("/ai/summary", {
        resumeId: resume.id,
        targetRole: role,
      });
      const summarySection = resume.sections.find((s) => s.type === "summary");
      if (summarySection) updateSection(summarySection.id, res.data.summary);
    } catch (err) {
      console.error("Failed to generate AI summary:", err);
      alert("AI summary generation failed.");
    }
  };

  if (loading) return <p>Loading Resume...</p>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      {/* Editor */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Edit Resume</h2>

        {/* Skill Suggestions */}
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

        <button
          onClick={generateAISummary}
          disabled={!resume.id}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          Generate AI Summary
        </button>

        {resume.healthScore !== undefined && (
          <p className="mt-4 font-semibold text-gray-700">
            Resume Health: {resume.healthScore}%
          </p>
        )}
      </div>

      {/* Preview */}
      <ResumePreview resume={resume} />
    </div>
  );
};

export default ResumeEditor;
