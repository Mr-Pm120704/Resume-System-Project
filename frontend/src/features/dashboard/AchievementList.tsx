import React from "react";
import { AchievementType } from "../../types/resume";

interface Props {
  achievements: AchievementType[];
}

const AchievementList: React.FC<Props> = ({ achievements }) => (
  <div className="p-6 bg-white rounded-lg shadow-md">
    <h2 className="text-xl font-bold mb-4">Achievements</h2>
    {achievements.length === 0 ? (
      <p>No achievements yet.</p>
    ) : (
      <ul>
        {achievements.map((a) => (
          <li key={a.id} className="mb-3 border-b pb-2">
            <h3 className="font-semibold">{a.title} {a.platform && `(${a.platform})`}</h3>
            <p className="text-gray-600">{a.description}</p>
            {a.url && (
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                View
              </a>
            )}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default AchievementList;
