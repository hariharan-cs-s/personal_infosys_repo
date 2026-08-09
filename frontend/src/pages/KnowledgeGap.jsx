import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SkillGapHeatmap, { getSkillLevelInfo, getGapLevelInfo } from "../components/SkillGapHeatmap";
import {
  detectGaps,
  getCompetenciesByDesignation,
  getEmployeeSkills,
} from "../services/platformService";

function KnowledgeGap() {
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const employeeId = localStorage.getItem("employeeId");
  const token = localStorage.getItem("token");
  const designation =
    localStorage.getItem("designation") || "Not Assigned";
  const userRole = (localStorage.getItem("role") || "EMPLOYEE").toUpperCase();
  const userName = [
    localStorage.getItem("firstName"),
    localStorage.getItem("lastName"),
  ]
    .filter(Boolean)
    .join(" ");

  const roleDescriptions = {
    EMPLOYEE:
      "Employee gap analysis identifies your personal skill deficiencies against the required competencies for your role.",
    HR:
      "HR gap analysis helps uncover organizational competency shortages and alignment issues across roles.",
    MANAGER:
      "Manager gap analysis reveals team-level skill gaps so you can coach and assign the right work.",
    ADMIN:
      "Admin gap analysis provides a strategic view of skills across the organization for planning and training.",
  };

  const gapDescription = roleDescriptions[userRole] ||
    "Knowledge gap analysis compares current skills to required competencies and highlights missing skills or low proficiency levels.";

  const [requiredSkills, setRequiredSkills] = useState([]);
  const [currentSkills, setCurrentSkills] = useState([]);

  const runGapAnalysis = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await detectGaps(employeeId);
      const gapResults = response.data || [];
      setGaps(gapResults);
      setSuccessMessage(`Gap detection completed for ${userName || "your account"}. ${gapResults.length} gap(s) identified.`);
      setError("");
    } catch (err) {
      console.error(err);
      if (err.response?.status === 404) {
        setError("Employee not found. Please confirm your login and employee ID.");
      } else {
        setError("Unable to run gap detection. Ensure backend is available and an employee ID is set.");
      }
      setSuccessMessage("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const competencyResponse = await getCompetenciesByDesignation(designation);
      setRequiredSkills(competencyResponse.data || []);

      const skillResponse = await getEmployeeSkills(employeeId);
      setCurrentSkills(skillResponse.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // Combine current skills and competencies into structured items for the Heatmap component
  const heatmapData = requiredSkills.map((req) => {
    const matchedCurrent = currentSkills.find(
      (c) => (c.skill?.skillId || c.skillId) === (req.skill?.skillId || req.skillId)
    );
    const currVal = matchedCurrent ? Number(matchedCurrent.currentLevel) : 0;
    const reqVal = Number(req.requiredLevel) || 80;
    const gapVal = Math.max(0, reqVal - currVal);

    return {
      id: req.id || req.skill?.skillId,
      name: req.skill?.skillName || "Skill",
      category: req.skill?.category || "Technical",
      current: currVal,
      target: reqVal,
      gap: gapVal,
      employee: userName || "Employee User",
      role: designation
    };
  });

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar role={(localStorage.getItem("role") || "EMPLOYEE")} />

      <div className="flex-1">
        <Navbar title="Knowledge Gap Analysis" />

        <div className="p-8">
          {/* Header Card */}
          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-3">Knowledge Gap Analysis</h2>
            <p className="text-gray-500 mb-4">{gapDescription}</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-xl p-4 bg-slate-50">
                <h3 className="font-semibold text-slate-700 mb-1">Designation</h3>
                <p className="font-medium text-indigo-600">{designation}</p>
              </div>
              <div className="border rounded-xl p-4 bg-slate-50">
                <h3 className="font-semibold text-slate-700 mb-1">Employee</h3>
                <p className="font-medium text-slate-800">{userName || "Employee user"}</p>
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={runGapAnalysis}
                disabled={loading || !employeeId || !token}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow"
              >
                {loading ? "Analyzing gaps..." : "Run Gap Detection"}
              </button>
              {(!employeeId || !token) && (
                <p className="mt-3 text-sm text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                  Note: Offline / Demo Mode. The Heatmap below is active with real-time level color coding! Log in for live backend sync.
                </p>
              )}
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            {successMessage && <p className="mt-4 text-sm text-green-600 font-semibold">{successMessage}</p>}
          </div>

          {/* 🌟 HEATMAP VISUALIZATION COMPONENT 🌟 */}
          <SkillGapHeatmap
            items={heatmapData}
            title="Skill Gap Heatmap & Level Analysis"
            subtitle="Displays skill proficiency levels (High, Medium, Low) and gaps across your competencies"
          />

          {/* Current vs Target Inventory */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-slate-800">Required Competencies</h3>
              {requiredSkills.length === 0 ? (
                <p className="text-gray-500 text-sm italic">No competency requirements mapped yet.</p>
              ) : (
                <div className="space-y-4">
                  {requiredSkills.map((item, index) => (
                    <div key={index} className="border rounded-lg p-4 bg-slate-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-slate-800">{item.skill?.skillName || "Skill"}</span>
                        <span className="text-sm font-bold text-indigo-600">Target: {item.requiredLevel}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${item.requiredLevel}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-slate-800">Current Skill Inventory</h3>
              {currentSkills.length === 0 ? (
                <p className="text-gray-500 text-sm italic">No current skills added yet.</p>
              ) : (
                <div className="space-y-4">
                  {currentSkills.map((item, index) => {
                    const levelInfo = getSkillLevelInfo(item.currentLevel);
                    return (
                      <div key={index} className="border rounded-lg p-4 bg-slate-50">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-slate-800">{item.skill?.skillName || "Skill"}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${levelInfo.badgeClass}`}>
                            {levelInfo.label} ({item.currentLevel}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div className={`h-3 rounded-full ${levelInfo.cellBg}`} style={{ width: `${item.currentLevel}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Detected Gaps Section */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-slate-800">Detected Skill Gaps</h3>
            {gaps.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-6 text-slate-600">
                Run gap detection to compare current skills against required competencies and view gap severity cards.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {gaps.map((gap, index) => {
                  const skillName = gap.skill?.skillName || gap.skill || gap.skillName || "Unknown Skill";
                  const currentLevel = gap.currentLevel ?? 0;
                  const requiredLevel = gap.requiredLevel ?? 0;
                  const gapValue = gap.gap ?? 0;
                  const gapInfo = getGapLevelInfo(gapValue);
                  const levelInfo = getSkillLevelInfo(currentLevel);

                  return (
                    <div key={gap.id ?? index} className={`bg-white rounded-xl shadow p-6 border-l-4 ${
                      gapValue > 30 ? "border-l-rose-500" : gapValue > 10 ? "border-l-amber-500" : "border-l-emerald-500"
                    }`}>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-lg font-bold text-slate-800">{skillName}</h4>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${gapInfo.badgeClass}`}>
                          {gapInfo.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-3 bg-slate-50 p-3 rounded-lg">
                        <div>Current Level: <strong className={levelInfo.textClass}>{currentLevel}% ({levelInfo.label})</strong></div>
                        <div>Required Target: <strong className="text-slate-800">{requiredLevel}%</strong></div>
                        <div className="col-span-2 text-rose-600 font-bold">Skill Gap: -{gapValue}%</div>
                      </div>
                      <p className="text-xs text-slate-600">
                        Recommendation: Focus on targeted learning to elevate level from {levelInfo.label} to target ({requiredLevel}%).
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeGap;

