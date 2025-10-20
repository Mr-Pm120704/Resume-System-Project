import React from "react";
import { SkillSuggestion } from "../../types/resume";

interface Props {
  suggestions: SkillSuggestion[];
  onAddSkill: (skill: string) => void;
}

const SkillSuggestions: React.FC<Props> = ({ suggestions, onAddSkill }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="bg-yellow-50 p-4 rounded-lg shadow-md mb-4">
      <h3 className="font-semibold mb-2">AI Skill Suggestions</h3>
      <div className="flex flex-wrap">
        {suggestions.map((s) => (
          <button
            key={s.skill}
            className="bg-blue-100 text-blue-800 px-3 py-1 m-1 rounded-full hover:bg-blue-200"
            onClick={() => onAddSkill(s.skill)}
          >
            {s.skill} ({Math.round(s.confidence * 100)}%)
          </button>
        ))}
      </div>
    </div>
  );
};

export default SkillSuggestions;
