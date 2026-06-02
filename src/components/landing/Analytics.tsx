"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

const productivityData = [
  { month: "Jan", productivity: 72 },
  { month: "Feb", productivity: 78 },
  { month: "Mar", productivity: 74 },
  { month: "Apr", productivity: 82 },
  { month: "May", productivity: 85 },
  { month: "Jun", productivity: 88 },
  { month: "Jul", productivity: 92 },
  { month: "Aug", productivity: 90 },
];

const attendanceTrends = [
  { week: "W1", rate: 88 },
  { week: "W2", rate: 92 },
  { week: "W3", rate: 90 },
  { week: "W4", rate: 94 },
  { week: "W5", rate: 91 },
  { week: "W6", rate: 96 },
  { week: "W7", rate: 93 },
  { week: "W8", rate: 97 },
];

const payrollDistribution = [
  { name: "Engineering", value: 42, color: "#6D5DFC" },
  { name: "Design", value: 18, color: "#B794F4" },
  { name: "Marketing", value: 15, color: "#F8B4D9" },
  { name: "Sales", value: 13, color: "#93C5FD" },
  { name: "Operations", value: 12, color: "#6EE7B7" },
];

const departmentPerformance = [
  { dept: "Eng", score: 92 },
  { dept: "Design", score: 88 },
  { dept: "Mktg", score: 85 },
  { dept: "Sales", score: 90 },
  { dept: "HR", score: 87 },
  { dept: "Ops", score: 83 },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Analytics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const tooltipStyle = {
    borderRadius: "12px",
    border: "none",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    fontSize: "12px",
    fontFamily: "var(--font-outfit)",
  };

  return (
    <section
      id="analytics"
      ref={ref}
      className="py-24 sm:py-32 px-6 lg:px-8 landing-section"
      style={{
        background:
          "linear-gradient(180deg, var(--landing-bg) 0%, #F0EDFF 50%, var(--landing-bg) 100%)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-[#6D5DFC] tracking-wide uppercase mb-4">
            Analytics Dashboard
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-6 max-w-3xl mx-auto leading-tight">
            Data-Driven{" "}
            <span className="gradient-text">Workforce Insights</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Beautiful, actionable analytics that help you make informed decisions
            about your team.
          </p>
        </motion.div>

        {/* Analytics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* Employee Productivity */}
          <motion.div variants={cardVariants} className="landing-card p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Employee Productivity
                </h3>
                <p className="text-sm text-[#6B7280]">Last 8 months</p>
              </div>
              <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 px-3 py-1.5 rounded-xl">
                ↑ 12.5%
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={productivityData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  domain={[60, 100]}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="productivity"
                  stroke="#6D5DFC"
                  strokeWidth={3}
                  dot={{ fill: "#6D5DFC", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#6D5DFC", strokeWidth: 2, stroke: "#fff" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Attendance Trends */}
          <motion.div variants={cardVariants} className="landing-card p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Attendance Trends
                </h3>
                <p className="text-sm text-[#6B7280]">Weekly average</p>
              </div>
              <span className="text-xs font-semibold text-[#6D5DFC] bg-[#6D5DFC]/10 px-3 py-1.5 rounded-xl">
                97% peak
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={attendanceTrends}>
                <defs>
                  <linearGradient
                    id="attendanceGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#B794F4" stopOpacity={0.3} />
                    <stop
                      offset="100%"
                      stopColor="#B794F4"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  domain={[80, 100]}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#B794F4"
                  strokeWidth={2.5}
                  fill="url(#attendanceGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Payroll Distribution */}
          <motion.div variants={cardVariants} className="landing-card p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-base font-bold text-[#111827]">
                Payroll Distribution
              </h3>
              <p className="text-sm text-[#6B7280]">By department</p>
            </div>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie
                    data={payrollDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {payrollDistribution.map((entry, index) => (
                      <Cell key={`payroll-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2.5">
                {payrollDistribution.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: item.color }}
                      />
                      <span className="text-[#6B7280]">{item.name}</span>
                    </div>
                    <span className="font-semibold text-[#111827]">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Department Performance */}
          <motion.div variants={cardVariants} className="landing-card p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Department Performance
                </h3>
                <p className="text-sm text-[#6B7280]">Score out of 100</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={departmentPerformance} barCategoryGap="20%">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="dept"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  domain={[70, 100]}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D5DFC" />
                    <stop offset="100%" stopColor="#B794F4" />
                  </linearGradient>
                </defs>
                <Bar
                  dataKey="score"
                  fill="url(#barGrad)"
                  radius={[8, 8, 0, 0]}
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
