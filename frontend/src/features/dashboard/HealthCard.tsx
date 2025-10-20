import React from "react";

interface Props {
  healthScore: number;
  suggestions: string[];
}

const HealthCard: React.FC<Props> = ({ healthScore, suggestions }) => (
  <div className="p-6 bg-white rounded-lg shadow-md">
    <h2 className="text-xl font-bold mb-2">Resume Health</h2>
    <div className="w-full bg-gray-200 rounded h-4 mb-3">
      <div
        className="bg-green-500 h-4 rounded"
        style={{ width: `${healthScore}%` }}
      />
    </div>
    <p className="mb-2 font-semibold">{healthScore}%</p>
    {suggestions.length > 0 && (
      <ul className="list-disc list-inside text-gray-700">
        {suggestions.map((s, idx) => (
          <li key={idx}>{s}</li>
        ))}
      </ul>
    )}
  </div>
);

export default HealthCard;
