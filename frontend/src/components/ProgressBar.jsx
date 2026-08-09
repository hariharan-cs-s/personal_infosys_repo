import React from "react";

export default function ProgressBar({ label, percentage, color = "bg-indigo-600" }) {
  const clamped = Math.min(100, Math.max(0, percentage || 0));

  return (
    <div className="w-full mb-4">
      {label && (
        <div className="flex justify-between items-center mb-1 text-sm font-medium text-gray-700">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        ></div>
      </div>
    </div>
  );
}
