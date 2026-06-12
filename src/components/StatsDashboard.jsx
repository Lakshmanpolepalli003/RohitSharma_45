import React, { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  Tooltip,
} from "recharts";
import { statsData, runsChartData, radarData } from "../data/data";
import { useScrollReveal, useCountUp } from "../hooks/useScrollReveal";

const TABS = ["Test", "ODI", "T20I", "IPL"];

function StatCard({ icon, value, label, delay = 0, isVisible }) {
  const numericValue = parseFloat(String(value).replace(/,/g, ""));
  const isFloat = String(value).includes(".");
  const hasComma = String(value).includes(",");
  const count = useCountUp(numericValue, 1800, isVisible);

  const displayCount = isFloat
    ? count.toFixed(2)
    : hasComma
      ? count.toLocaleString()
      : count;

  return (
    <div
      className="card-dark p-6 rounded-2xl flex flex-col gap-3 transition-all duration-700"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="icon-badge">
        <span className="text-xl">{icon}</span>
      </div>
      <div>
        <div className="stat-number">{isVisible ? displayCount : 0}</div>
        <div className="text-gray-400 text-sm font-medium mt-1">{label}</div>
      </div>
    </div>
  );
}

function CustomBar(props) {
  const { x, y, width, height } = props;
  return (
    <g>
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8c040" />
          <stop offset="100%" stopColor="#c9a84c" />
        </linearGradient>
      </defs>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="url(#barGrad)"
        rx={4}
      />
    </g>
  );
}

export default function StatsDashboard() {
  const [activeTab, setActiveTab] = useState("ODI");
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const [statsRef, statsVisible] = useScrollReveal(0.1);
  const [chartsRef, chartsVisible] = useScrollReveal(0.1);
  const current = statsData[activeTab];

  const mainStats = [
    { icon: "📈", value: current.matches, label: "Matches" },
    { icon: "🏏", value: current.runs.toLocaleString(), label: "Runs" },
    { icon: "🎯", value: current.average.toFixed(2), label: "Average" },
    { icon: "⚡", value: current.strikeRate.toFixed(2), label: "Strike Rate" },
  ];

  const extraStats = [
    { icon: "💯", value: current.centuries, label: "100s" },
    { icon: "5️⃣", value: current.fifties, label: "50s" },
    { icon: "🔝", value: current.highScore, label: "High Score" },
    { icon: "🔄", value: current.wickets, label: "Wickets" },
  ];

  return (
    <section
      id="stats"
      className="py-24 relative"
      style={{ background: "#0a0f1e" }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "400px",
            height: "400px",
            background: "#d4a017",
            top: "5%",
            right: "-5%",
            opacity: 0.06,
          }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-12 transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <p className="section-label">NUMBERS</p>
          <h2 className="section-title">
            STATISTICS <span className="gold">DASHBOARD</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Format Tabs – matching screenshot 5 exactly */}
        <div
          className="flex justify-center gap-3 mb-12 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transitionDelay: "200ms" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="tab-btn"
              style={{
                borderColor:
                  activeTab === tab ? "#d4a017" : "rgba(212,160,23,0.3)",
                color: activeTab === tab ? "#d4a017" : "rgba(255,255,255,0.6)",
                background: "transparent",
                padding: "0.5rem 1.75rem",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "0.9rem",
                border: `1px solid ${activeTab === tab ? "#d4a017" : "rgba(212,160,23,0.3)"}`,
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Main stat cards – 4 column matching screenshot */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 transition-all duration-700"
          style={{
            opacity: statsVisible ? 1 : 0,
            transform: statsVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          {mainStats.map(({ icon, value, label }, i) => (
            <StatCard
              key={label}
              icon={icon}
              value={value}
              label={label}
              delay={i * 80}
              isVisible={statsVisible}
            />
          ))}
        </div>

        {/* Extra stat cards */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          style={{
            opacity: statsVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.3s",
          }}
        >
          {extraStats.map(({ icon, value, label }, i) => (
            <StatCard
              key={label}
              icon={icon}
              value={value}
              label={label}
              delay={300 + i * 80}
              isVisible={statsVisible}
            />
          ))}
        </div>

        {/* Charts row – matching screenshot 4 exactly */}
        <div
          ref={chartsRef}
          className="grid lg:grid-cols-2 gap-6 transition-all duration-700"
          style={{
            opacity: chartsVisible ? 1 : 0,
            transform: chartsVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          {/* Bar chart */}
          <div className="card-dark p-6 rounded-2xl">
            <h3 className="text-xl font-black text-white mb-6">
              Runs by Format
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={runsChartData}
                margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                  vertical={false}
                />
                <XAxis
                  dataKey="format"
                  tick={{ fill: "#9ca3af", fontSize: 13, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => v.toLocaleString()}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0d1427",
                    border: "1px solid rgba(212,160,23,0.3)",
                    borderRadius: "12px",
                    color: "#fff",
                    boxShadow: "0 0 20px rgba(0,0,0,0.4)",
                  }}
                  labelStyle={{
                    color: "#d4a017",
                    fontWeight: "bold",
                  }}
                  itemStyle={{
                    color: "#ffffff",
                    fontWeight: 600,
                  }}
                  cursor={{ fill: "rgba(212,160,23,0.08)" }}
                />
                <Bar dataKey="runs" shape={<CustomBar />} maxBarSize={80} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar chart */}
          <div className="card-dark p-6 rounded-2xl">
            <h3 className="text-xl font-black text-white mb-6">
              Performance Radar
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "#9ca3af", fontSize: 13 }}
                />
                <Radar
                  name="Rohit"
                  dataKey="value"
                  stroke="#d4a017"
                  fill="#d4a017"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0d1427",
                    border: "1px solid rgba(212,160,23,0.3)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
