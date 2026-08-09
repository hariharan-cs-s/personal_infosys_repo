import React, { useState } from "react";
import {
  Grid,
  BarChart2,
  Filter,
  Info,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Award,
  Layers,
  ArrowUpRight
} from "lucide-react";

/**
 * Skill Level Color Logic:
 * High: >= 75%  -> Green / Emerald
 * Medium: 45%-74% -> Yellow / Amber
 * Low: < 45%    -> Red / Rose
 */
export const getSkillLevelInfo = (level) => {
  const val = Number(level) || 0;
  if (val >= 75) {
    return {
      label: "High",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      cellBg: "bg-emerald-500",
      textClass: "text-emerald-700",
      barBg: "bg-emerald-500",
      dotBg: "bg-emerald-500",
      bgLight: "bg-emerald-50",
      border: "border-emerald-200",
      hex: "#10B981"
    };
  } else if (val >= 45) {
    return {
      label: "Medium",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      cellBg: "bg-amber-400",
      textClass: "text-amber-700",
      barBg: "bg-amber-500",
      dotBg: "bg-amber-400",
      bgLight: "bg-amber-50",
      border: "border-amber-200",
      hex: "#F59E0B"
    };
  } else {
    return {
      label: "Low",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
      cellBg: "bg-rose-500",
      textClass: "text-rose-700",
      barBg: "bg-rose-500",
      dotBg: "bg-rose-500",
      bgLight: "bg-rose-50",
      border: "border-rose-200",
      hex: "#EF4444"
    };
  }
};

export const getGapLevelInfo = (gap) => {
  const val = Number(gap) || 0;
  if (val <= 10) {
    return {
      status: "Low Gap (Satisfied)",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      icon: CheckCircle2,
      textColor: "text-emerald-600"
    };
  } else if (val <= 30) {
    return {
      status: "Medium Gap",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      icon: AlertTriangle,
      textColor: "text-amber-600"
    };
  } else {
    return {
      status: "High Gap (Critical)",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
      icon: Flame,
      textColor: "text-rose-600"
    };
  }
};

// Default mock data when prop data is empty or during offline testing
const defaultSkillData = [
  { id: 1, name: "Java & Core Concepts", category: "Backend", current: 90, target: 85, employee: "Hariharan S", role: "Software Engineer" },
  { id: 2, name: "Spring Boot & APIs", category: "Backend", current: 55, target: 85, employee: "Hariharan S", role: "Software Engineer" },
  { id: 3, name: "React.js & Frontend", category: "Frontend", current: 70, target: 80, employee: "Hariharan S", role: "Software Engineer" },
  { id: 4, name: "SQL & Database Admin", category: "Database", current: 80, target: 75, employee: "Hariharan S", role: "Software Engineer" },
  { id: 5, name: "Docker & Containerization", category: "Cloud & DevOps", current: 35, target: 75, employee: "Hariharan S", role: "Software Engineer" },
  { id: 6, name: "Microservices Architecture", category: "Backend", current: 40, target: 80, employee: "Hariharan S", role: "Software Engineer" },
  { id: 7, name: "AWS / Cloud Deployment", category: "Cloud & DevOps", current: 25, target: 70, employee: "Hariharan S", role: "Software Engineer" },
  { id: 8, name: "Agile & Team Work", category: "Soft Skills", current: 85, target: 80, employee: "Hariharan S", role: "Software Engineer" },
];

const orgEmployees = [
  { name: "Hariharan S", role: "Software Engineer", dept: "Engineering" },
  { name: "Anita Sharma", role: "Frontend Developer", dept: "UI/UX" },
  { name: "Rajesh Kumar", role: "DevOps Engineer", dept: "Infrastructure" },
  { name: "Priya Patel", role: "Backend Developer", dept: "Engineering" },
  { name: "Vikram Singh", role: "Data Analyst", dept: "Analytics" },
];

function SkillGapHeatmap({
  items = [],
  title = "Skill Gap Heatmap & Proficiency Analysis",
  subtitle = "Interactive visualization of current skill levels vs target requirements with color-coded severity",
  isOrgWide = false,
  employeesList = [],
  skillsList = []
}) {
  const [viewMode, setViewMode] = useState("heatmap"); // heatmap | chart | grid
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredItem, setHoveredItem] = useState(null);

  // Normalize input data
  const processedData = (items && items.length > 0 ? items : defaultSkillData).map((item, idx) => {
    const current = Number(item.currentLevel ?? item.current ?? item.level ?? 50);
    const target = Number(item.requiredLevel ?? item.target ?? 80);
    const rawGap = item.gap !== undefined ? item.gap : Math.max(0, target - current);

    return {
      id: item.id || idx,
      name: item.skill?.skillName || item.skillName || item.name || `Skill ${idx + 1}`,
      category: item.skill?.category || item.category || "Technical",
      current,
      target,
      gap: rawGap,
      employee: item.employee || "Hariharan S",
      role: item.role || "Software Engineer",
      levelInfo: getSkillLevelInfo(current),
      gapInfo: getGapLevelInfo(rawGap)
    };
  });

  const categories = ["All", ...Array.from(new Set(processedData.map((d) => d.category)))];

  const filteredData = selectedCategory === "All"
    ? processedData
    : processedData.filter((d) => d.category === selectedCategory);

  // Statistics summary
  const totalSkills = filteredData.length;
  const highCount = filteredData.filter((d) => d.current >= 75).length;
  const medCount = filteredData.filter((d) => d.current >= 45 && d.current < 75).length;
  const lowCount = filteredData.filter((d) => d.current < 45).length;
  const avgGap = (filteredData.reduce((acc, curr) => acc + curr.gap, 0) / (totalSkills || 1)).toFixed(1);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden mb-8 transition-all">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400 border border-indigo-500/30">
              <Flame size={22} className="text-amber-400 animate-pulse" />
            </span>
            <h2 className="text-xl font-bold tracking-wide">{title}</h2>
          </div>
          <p className="text-sm text-slate-300 mt-1">{subtitle}</p>
        </div>

        {/* View mode toggle buttons */}
        <div className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700">
          <button
            onClick={() => setViewMode("heatmap")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              viewMode === "heatmap"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Grid size={15} />
            Heatmap Grid
          </button>
          <button
            onClick={() => setViewMode("chart")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              viewMode === "chart"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <BarChart2 size={15} />
            Gap Comparison
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              viewMode === "grid"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers size={15} />
            Category Cards
          </button>
        </div>
      </div>

      {/* Control bar: Legend & Filter */}
      <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px] mr-1 flex items-center gap-1">
            <Info size={14} className="text-slate-400" /> Skill Levels:
          </span>
          
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold shadow-xs">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-xs"></span>
            <span>High (&ge;75%)</span>
            <span className="ml-1 bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {highCount}
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-semibold shadow-xs">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block shadow-xs"></span>
            <span>Medium (45%-74%)</span>
            <span className="ml-1 bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {medCount}
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 font-semibold shadow-xs">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-xs"></span>
            <span>Low (&lt;45%)</span>
            <span className="ml-1 bg-rose-200 text-rose-900 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {lowCount}
            </span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-slate-500" />
          <span className="text-xs font-semibold text-slate-600">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white text-xs border border-slate-300 rounded-lg px-3 py-1.5 font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-xs cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 relative min-h-[340px]">
        {/* Stat badges header */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Skills</p>
              <p className="text-xl font-bold text-slate-800 mt-0.5">{totalSkills}</p>
            </div>
            <Award className="text-indigo-500" size={24} />
          </div>

          <div className="bg-emerald-50/70 rounded-xl p-3.5 border border-emerald-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">Proficient (High)</p>
              <p className="text-xl font-bold text-emerald-800 mt-0.5">{highCount}</p>
            </div>
            <CheckCircle2 className="text-emerald-600" size={24} />
          </div>

          <div className="bg-amber-50/70 rounded-xl p-3.5 border border-amber-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Developing (Medium)</p>
              <p className="text-xl font-bold text-amber-800 mt-0.5">{medCount}</p>
            </div>
            <AlertTriangle className="text-amber-600" size={24} />
          </div>

          <div className="bg-rose-50/70 rounded-xl p-3.5 border border-rose-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-rose-700 uppercase tracking-wider">Avg Skill Gap</p>
              <p className="text-xl font-bold text-rose-800 mt-0.5">{avgGap}%</p>
            </div>
            <Flame className="text-rose-600" size={24} />
          </div>
        </div>

        {/* MODE 1: HEATMAP GRID MATRIX */}
        {viewMode === "heatmap" && (
          <div className="space-y-6">
            {!isOrgWide ? (
              // Individual Skill Heatmap Tiles Grid
              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center justify-between">
                  <span>Skill Competency Matrix Cells</span>
                  <span className="text-xs font-normal text-slate-500">Hover cell for details</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
                  {filteredData.map((item) => {
                    const levelInfo = item.levelInfo;
                    const isHovered = hoveredItem?.id === item.id;

                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setHoveredItem(item)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`relative rounded-xl p-4 transition-all duration-200 border cursor-pointer ${
                          levelInfo.bgLight
                        } ${levelInfo.border} hover:shadow-md hover:scale-[1.02]`}
                      >
                        {/* Heatmap intensity indicator tag */}
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {item.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${levelInfo.badgeClass}`}
                          >
                            {levelInfo.label} ({item.current}%)
                          </span>
                        </div>

                        <h4 className="font-bold text-slate-800 text-sm line-clamp-1 mb-2">
                          {item.name}
                        </h4>

                        {/* Cell visual color bar */}
                        <div className="w-full bg-slate-200/80 rounded-full h-3.5 p-0.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${levelInfo.cellBg}`}
                            style={{ width: `${Math.min(100, item.current)}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center mt-3.5 text-xs text-slate-600">
                          <span>Target: <strong className="text-slate-800">{item.target}%</strong></span>
                          {item.gap > 0 ? (
                            <span className="font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded text-[11px]">
                              Gap: -{item.gap}%
                            </span>
                          ) : (
                            <span className="font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                              Met
                            </span>
                          )}
                        </div>

                        {/* Interactive Tooltip Card on Hover */}
                        {isHovered && (
                          <div className="absolute z-30 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-slate-900 text-white text-xs rounded-xl p-3.5 shadow-2xl border border-slate-700 pointer-events-none transition-all">
                            <div className="font-bold text-sm text-indigo-300 mb-1">{item.name}</div>
                            <div className="text-slate-300 text-[11px] mb-2">{item.role} &bull; {item.category}</div>
                            <div className="space-y-1 text-slate-200 border-t border-slate-700 pt-2">
                              <div className="flex justify-between">
                                <span>Current Level:</span>
                                <span className="font-bold text-white">{item.current}% ({levelInfo.label})</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Required Target:</span>
                                <span className="font-bold text-white">{item.target}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Skill Gap:</span>
                                <span className={`font-bold ${item.gap > 0 ? "text-rose-400" : "text-emerald-400"}`}>
                                  {item.gap > 0 ? `-${item.gap}%` : "No Gap (100%)"}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              // Multi-employee Matrix View for HR/Manager/Admin
              (() => {
                const displayEmployees = employeesList && employeesList.length > 0
                  ? employeesList.map(e => ({
                      name: `${e.firstName || ""} ${e.lastName || ""}`.trim() || "Employee",
                      role: e.designation || "Not Mapped"
                    }))
                  : Array.from(new Set(processedData.map((d) => d.employee))).map(name => {
                      const found = processedData.find(d => d.employee === name);
                      return { name, role: found ? found.role : "Not Mapped" };
                    });

                const displaySkills = skillsList && skillsList.length > 0
                  ? skillsList.filter(s => selectedCategory === "All" || s.category === selectedCategory)
                  : Array.from(new Set(processedData.map((d) => d.name))).map(name => {
                      const found = processedData.find(d => d.name === name);
                      return { skillName: name, category: found ? found.category : "Technical" };
                    });

                return (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-xs">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-900 text-white border-b border-slate-700">
                          <th className="p-3 font-semibold min-w-[150px]">Employee</th>
                          <th className="p-3 font-semibold min-w-[150px]">Role</th>
                          {displaySkills.map((skill, sIdx) => (
                            <th key={sIdx} className="p-3 font-semibold text-center min-w-[120px]">
                              {skill.skillName || skill.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {displayEmployees.map((emp, empIdx) => (
                          <tr key={empIdx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                            <td className="p-3 font-bold text-slate-800">{emp.name}</td>
                            <td className="p-3 text-slate-500">{emp.role}</td>
                            {displaySkills.map((skill, sIdx) => {
                              const skillName = skill.skillName || skill.name;
                              const matchedSkill = processedData.find(
                                d => d.employee.toLowerCase() === emp.name.toLowerCase() && d.name.toLowerCase() === skillName.toLowerCase()
                              );

                              if (matchedSkill) {
                                const levelVal = matchedSkill.current;
                                const info = getSkillLevelInfo(levelVal);
                                return (
                                  <td key={sIdx} className="p-2 text-center">
                                    <div
                                      className={`py-2 px-1.5 rounded-lg font-extrabold text-white shadow-xs ${info.cellBg}`}
                                      title={`${emp.name} - ${skillName}: ${levelVal}% (${info.label})`}
                                    >
                                      {levelVal}%
                                    </div>
                                  </td>
                                );
                              } else {
                                return (
                                  <td key={sIdx} className="p-2 text-center">
                                    <div
                                      className="py-2 px-1.5 rounded-lg font-medium text-slate-400 bg-slate-100 border border-slate-200"
                                      title={`${emp.name} - ${skillName}: Not Assessed`}
                                    >
                                      -
                                    </div>
                                  </td>
                                );
                              }
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* MODE 2: VISUAL BAR & GAP COMPARISON CHART */}
        {viewMode === "chart" && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-700 mb-2 flex items-center justify-between">
              <span>Current vs Target Skill Benchmark</span>
              <span className="text-xs font-normal text-slate-500">Solid bar = Current | Dashed line = Target</span>
            </h3>

            {filteredData.map((item) => {
              const levelInfo = item.levelInfo;
              return (
                <div key={item.id} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${levelInfo.dotBg}`}></span>
                      <span className="font-bold text-slate-800 text-sm">{item.name}</span>
                      <span className="text-xs text-slate-400">({item.category})</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate-500">
                        Current: <strong className="text-slate-800">{item.current}%</strong>
                      </span>
                      <span className="text-slate-500">
                        Target: <strong className="text-slate-800">{item.target}%</strong>
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full font-bold border ${levelInfo.badgeClass}`}>
                        {levelInfo.label} Level
                      </span>
                    </div>
                  </div>

                  {/* Dual Bar Container */}
                  <div className="relative w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                    {/* Current Progress Fill */}
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${levelInfo.barBg}`}
                      style={{ width: `${Math.min(100, item.current)}%` }}
                    />
                    {/* Target marker vertical line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-slate-900 shadow-md"
                      style={{ left: `${Math.min(99, item.target)}%` }}
                      title={`Target: ${item.target}%`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MODE 3: CATEGORY & RECOMMENDATION CARDS */}
        {viewMode === "grid" && (
          <div className="grid md:grid-cols-2 gap-4">
            {filteredData.map((item) => {
              const levelInfo = item.levelInfo;
              const gapInfo = item.gapInfo;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-xl p-5 border shadow-xs transition hover:shadow-md ${levelInfo.border}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                      <h4 className="text-base font-bold text-slate-800 mt-0.5">{item.name}</h4>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${levelInfo.badgeClass}`}>
                      {levelInfo.label} ({item.current}%)
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="flex justify-between">
                      <span>Required Target:</span>
                      <span className="font-semibold text-slate-800">{item.target}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className={`font-bold ${gapInfo.textColor}`}>
                        {gapInfo.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500">Recommended Action:</span>
                    <a
                      href="/employee-assessment"
                      className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 hover:underline"
                    >
                      Improve Skill <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default SkillGapHeatmap;
