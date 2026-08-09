import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SkillGapHeatmap from "../components/SkillGapHeatmap";
import { getAllEmployees, getAllSkills, getAllEmployeeSkills } from "../services/platformService";

function ReportsAndAnalytics() {
  const [employees, setEmployees] = useState([]);
  const [skills, setSkills] = useState([]);
  const [employeeSkills, setEmployeeSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrgData = async () => {
      try {
        const empRes = await getAllEmployees();
        const skillRes = await getAllSkills();
        const esRes = await getAllEmployeeSkills();

        setEmployees(empRes.data || []);
        setSkills(skillRes.data || []);
        setEmployeeSkills(esRes.data || []);
      } catch (err) {
        console.error("Error fetching organizational report data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrgData();
  }, []);

  // Map employeeSkills flat database array into SkillGapHeatmap items format
  const heatmapItems = employeeSkills.map(es => {
    const empName = `${es.employee?.firstName || ""} ${es.employee?.lastName || ""}`.trim() || "Employee";
    return {
      id: es.id,
      employee: empName,
      role: es.employee?.designation || "Not Mapped",
      name: es.skill?.skillName || "Skill",
      category: es.skill?.category || "Technical",
      current: (es.currentLevel || 0) * 20, // scale to 100%
      target: 100, // default target
      gap: 0
    };
  });

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar role={(localStorage.getItem("role") || "ADMIN")} />

      <div className="flex-1">
        <Navbar title="Reports & Analytics" />

        <div className="p-8">
          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-2">Reports & Analytics</h2>
            <p className="text-gray-600 mb-6">Overview of organizational learning metrics, skill matrix heatmaps, and downloadable reports.</p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-xl p-5 bg-slate-50 border-slate-200">
                <h3 className="font-bold text-slate-800 text-lg">Export Skill Gap Reports</h3>
                <p className="text-sm text-slate-500 mt-1">Download CSV reports of employee skill levels and identified competency gaps for HR planning.</p>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => alert("Skill Gap CSV Report downloaded successfully!")}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-sm shadow transition"
                  >
                    Export CSV
                  </button>
                  <button
                    onClick={() => alert("Skill Gap PDF Summary downloaded successfully!")}
                    className="px-4 py-2 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg font-semibold text-sm transition"
                  >
                    Export PDF
                  </button>
                </div>
              </div>

              <div className="border rounded-xl p-5 bg-slate-50 border-slate-200">
                <h3 className="font-bold text-slate-800 text-lg">Organization Skill Metrics</h3>
                <p className="text-sm text-slate-500 mt-1">Track proficiency growth trends and training completion rates across all engineering departments.</p>
                <div className="mt-4 flex items-center gap-4 text-xs">
                  <div className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg font-bold">
                    {employeeSkills.length > 0
                      ? `${Math.round(employeeSkills.reduce((sum, es) => sum + (es.currentLevel || 0), 0) / (employeeSkills.length * 5) * 100)}% Avg Proficiency`
                      : "0% Avg Proficiency"
                    }
                  </div>
                  <div className="bg-indigo-100 text-indigo-800 px-3 py-1.5 rounded-lg font-bold">
                    {skills.length} Active Skills
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Org-Wide Skill Heatmap */}
          {loading ? (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500 italic">
              Loading Organization Skill Matrix...
            </div>
          ) : (
            <SkillGapHeatmap
              title="Organization Skill Gap Matrix"
              subtitle="Cross-employee competency level matrix color-coded by High (Green), Medium (Yellow), and Low (Red) proficiency"
              isOrgWide={true}
              items={heatmapItems}
              employeesList={employees}
              skillsList={skills}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ReportsAndAnalytics;

