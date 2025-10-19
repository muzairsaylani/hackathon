import React from "react";

const Timeline = () => {
  const activities = [
    { date: "2025-10-18", description: "Uploaded Blood Test Report" },
    { date: "2025-10-15", description: "Added manual BP and Sugar" },
    { date: "2025-10-10", description: "Uploaded X-Ray Report" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">Timeline</h2>
      <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl flex flex-col gap-4">
        {activities.map((act, index) => (
          <div key={index} className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">{act.date}</span>
            <span className="text-gray-700">{act.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
