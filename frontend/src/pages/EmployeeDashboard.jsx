import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getEmployeeSkills, getGapsByEmployee } from "../services/platformService";
import { getSkillLevelInfo } from "../components/SkillGapHeatmap";

import {
  BookOpen,
  GraduationCap,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

function EmployeeDashboard() {
  const firstName = localStorage.getItem("firstName") || "";
  const lastName = localStorage.getItem("lastName") || "";
  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  const employeeId = localStorage.getItem("employeeId");
  const [skills, setSkills] = useState([]);
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (employeeId) {
      const loadDashboardData = async () => {
        try {
          const skillsRes = await getEmployeeSkills(employeeId);
          setSkills(skillsRes.data || []);

          const gapsRes = await getGapsByEmployee(employeeId);
          setGaps(gapsRes.data || []);
        } catch (err) {
          console.error("Error loading dashboard metrics:", err);
        } finally {
          setLoading(false);
        }
      };
      loadDashboardData();
    } else {
      setLoading(false);
    }
  }, [employeeId]);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar role="EMPLOYEE" />

      <div className="flex-1">

        <Navbar title="Employee Dashboard" />

        <div className="p-8">
          {fullName && (
            <div className="mb-6">
              <p className="text-lg text-gray-600">Welcome {fullName}</p>
            </div>
          )}

          {/* Stats */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* Card */}

            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Total Skills
                  </p>
                  <h2 className="text-3xl font-bold mt-3">
                    {skills.length}
                  </h2>
                </div>
                <BookOpen
                  size={45}
                  className="text-indigo-600"
                />
              </div>
            </div>

            {/* Card */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    High Proficiency
                  </p>
                  <h2 className="text-3xl font-bold mt-3">
                    {skills.length > 0 ? skills.filter(s => s.currentLevel >= 4).length : 0}
                  </h2>
                </div>
                <GraduationCap
                  size={45}
                  className="text-green-600"
                />
              </div>
            </div>

            {/* Card */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Avg Proficiency
                  </p>
                  <h2 className="text-3xl font-bold mt-3">
                    {skills.length > 0 ? Math.round((skills.reduce((sum, s) => sum + (s.currentLevel || 0), 0) / (skills.length * 5)) * 100) : 0}%
                  </h2>
                </div>
                <TrendingUp
                  size={45}
                  className="text-orange-500"
                />
              </div>
            </div>

            {/* Card */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Knowledge Gaps
                  </p>
                  <h2 className="text-3xl font-bold mt-3">
                    {gaps.length}
                  </h2>
                </div>
                <AlertTriangle
                  size={45}
                  className="text-red-500"
                />
              </div>
            </div>
          </div>

          {/* Skill Progress */}

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                  Skill Progress & Heatmap Levels
                </h2>
                <a
                  href="/knowledge-gap"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  View Heatmap &rarr;
                </a>
              </div>

              {skills.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-500 italic text-sm">No skills added to your inventory yet.</p>
                  <a
                    href="/skills"
                    className="mt-4 inline-block text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-lg transition"
                  >
                    Add Skills Now
                  </a>
                </div>
              ) : (
                skills.map((skill) => {
                  const valPercentage = (skill.currentLevel || 0) * 20;
                  const levelInfo = getSkillLevelInfo(valPercentage);
                  return (
                    <div key={skill.id} className="mb-5">
                      <div className="flex justify-between items-center mb-1.5 text-sm">
                        <span className="font-semibold text-slate-700">{skill.skill?.skillName || "Skill"}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${levelInfo.badgeClass}`}>
                            {levelInfo.label} ({valPercentage}%)
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${levelInfo.cellBg}`}
                          style={{ width: `${valPercentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
                        <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-5">
                Recommended Learning
              </h2>

              <div className="space-y-4">

                <div className="border rounded-lg p-4">
                  React Advanced
                </div>

                <div className="border rounded-lg p-4">
                  Spring Boot Security
                </div>

                <div className="border rounded-lg p-4">
                  Docker Essentials
                </div>

                <div className="border rounded-lg p-4">
                  Microservices
                </div>

              </div>

            </div>

          </div>
                    <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-xl font-bold mb-5">
              Recent Activity
            </h2>

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3">
                    Activity
                  </th>

                  <th className="text-left py-3">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b">

                  <td className="py-3">
                    Completed Java Course
                  </td>

                  <td>Yesterday</td>

                </tr>

                <tr className="border-b">

                  <td className="py-3">
                    Added React Skill
                  </td>

                  <td>2 Days Ago</td>

                </tr>

                <tr>

                  <td className="py-3">
                    SQL Assessment Passed
                  </td>

                  <td>Last Week</td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EmployeeDashboard;