"use client";

import React from "react";
import { ResumeType } from "@/types/resume";
import SkillChip from "./SkillChip";

interface Props {
  resume: ResumeType;
}

const ResumePreview: React.FC<Props> = ({ resume }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-h-[80vh] overflow-y-auto">
      {resume.sections.map((section) => (
        <div key={section.id} className="mb-4">
          {section.type !== "skill" && <h3 className="font-semibold">{section.title}</h3>}
          {section.type === "skill" ? (
            <div className="flex flex-wrap gap-2">
              {section.content.split(",").map((s) => (
                <SkillChip key={s} skill={s.trim()} verified={Math.random() > 0.5} />
              ))}
            </div>
          ) : (
            <p className="text-gray-700">{section.content}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default ResumePreview;
