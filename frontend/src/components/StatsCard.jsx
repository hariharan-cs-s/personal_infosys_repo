import React from "react";

export default function StatsCard({ title, value, icon: Icon, color = "indigo", subtext }) {
  const colorClasses = {
    indigo: "text-indigo-600 bg-indigo-50",
    green: "text-green-600 bg-green-50",
    orange: "text-orange-600 bg-orange-50",
    red: "text-red-600 bg-red-50",
    blue: "text-blue-600 bg-blue-50",
  };

  const selectedColor = colorClasses[color] || colorClasses.indigo;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">{value}</h2>
          {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${selectedColor}`}>
            <Icon size={28} />
          </div>
        )}
      </div>
    </div>
  );
}
