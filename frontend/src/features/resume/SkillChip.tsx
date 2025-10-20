import React from "react";

interface Props {
  skill: string;
  verified?: boolean;
}

const SkillChip: React.FC<Props> = ({ skill, verified }) => (
  <span className={`inline-block px-3 py-1 m-1 rounded-full text-sm font-medium ${
    verified ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
  }`}>
    {skill} {verified && "✔️"}
  </span>
);

export default SkillChip;
