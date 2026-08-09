import React from "react";
import { User, Mail, Briefcase } from "lucide-react";

export default function ProfileCard({ name, email, designation, department, employeeId }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 flex flex-col items-center text-center">
      <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-inner">
        <User size={40} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{name || "User Profile"}</h3>
      {designation && <p className="text-sm font-semibold text-indigo-600 mt-1">{designation}</p>}
      {employeeId && (
        <span className="mt-2 inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-mono">
          {employeeId}
        </span>
      )}

      <div className="w-full border-t border-gray-100 mt-4 pt-4 space-y-2 text-left text-sm text-gray-600">
        {email && (
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-gray-400" />
            <span className="truncate">{email}</span>
          </div>
        )}
        {department && (
          <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-gray-400" />
            <span>{department}</span>
          </div>
        )}
      </div>
    </div>
  );
}
