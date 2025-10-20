import React from "react";
import { FeedbackType } from "../../types/resume";

interface Props {
  feedbacks: FeedbackType[];
}

const FeedbackList: React.FC<Props> = ({ feedbacks }) => (
  <div className="p-6 bg-white rounded-lg shadow-md">
    <h2 className="text-xl font-bold mb-4">Feedback</h2>
    {feedbacks.length === 0 ? (
      <p>No feedback yet.</p>
    ) : (
      <ul>
        {feedbacks.map((f) => (
          <li key={f.id} className="mb-3 border-b pb-2">
            <p className="text-gray-700">{f.comment}</p>
            <p className="text-sm text-gray-500">
              Section: {f.section} | By: {f.createdBy || "Peer"}
            </p>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default FeedbackList;
