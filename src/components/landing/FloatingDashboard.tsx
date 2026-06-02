"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  TrendingUp,
  Users,
  CalendarCheck,
  DollarSign,
} from "lucide-react";

const growthData = [
  { month: "Jan", employees: 120 },
  { month: "Feb", employees: 145 },
  { month: "Mar", employees: 162 },
  { month: "Apr", employees: 178 },
  { month: "May", employees: 210 },
  { month: "Jun", employees: 248 },
  { month: "Jul", employees: 285 },
];

const donutData = [
  { name: "Engineering", value: 35, color: "#6D5DFC" },
  { name: "Design", value: 20, color: "#B794F4" },
  { name: "Marketing", value: 18, color: "#F8B4D9" },
  { name: "Sales", value: 15, color: "#93C5FD" },
  { name: "HR", value: 12, color: "#6EE7B7" },
];

const attendanceData = [
  { day: "Mon", present: 92, absent: 8 },
  { day: "Tue", present: 88, absent: 12 },
  { day: "Wed", present: 95, absent: 5 },
  { day: "Thu", present: 91, absent: 9 },
  { day: "Fri", present: 85, absent: 15 },
];

export default function FloatingDashboard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-12 sm:py-20 px-6 lg:px-8 landing-section"
      style={{
        background:
          "linear-gradient(180deg, var(--landing-bg) 0%, #F0EDFF 50%, var(--landing-bg) 100%)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative flex items-center justify-center min-h-[500px] sm:min-h-[600px]">
          {/* Card 1: Employee Growth Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -3 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotate: -3 }
                : { opacity: 0, y: 60 }
            }
            transition={{ duration: 0.8, delay: 0.1 }}
            className="absolute left-0 sm:left-[5%] top-4 sm:top-8 w-[280px] sm:w-[340px] landing-card p-5 sm:p-6 animate-float z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#6D5DFC]/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-[#6D5DFC]" />
                </div>
                <span className="text-sm font-semibold text-[#111827]">
                  Employee Growth
                </span>
              </div>
              <span className="text-xs font-medium text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                +18%
              </span>
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient
                    id="growthGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#6D5DFC" stopOpacity={0.3} />
                    <stop
                      offset="100%"
                      stopColor="#6D5DFC"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="employees"
                  stroke="#6D5DFC"
                  strokeWidth={2.5}
                  fill="url(#growthGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Card 2: Total Employees Donut */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 2 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotate: 2 }
                : { opacity: 0, y: 60 }
            }
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute right-0 sm:right-[5%] top-0 w-[240px] sm:w-[280px] landing-card p-5 sm:p-6 animate-float-delayed z-20"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-[#B794F4]/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#B794F4]" />
              </div>
              <span className="text-sm font-semibold text-[#111827]">
                Total Employees
              </span>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative">
                <ResponsiveContainer width={140} height={140}>
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={62}
                      paddingAngle={3}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-[#111827]">
                      285
                    </span>
                    <p className="text-[10px] text-[#6B7280]">Total</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Attendance Overview */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -1 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotate: -1 }
                : { opacity: 0, y: 60 }
            }
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute left-[8%] sm:left-[15%] bottom-4 sm:bottom-8 w-[280px] sm:w-[320px] landing-card p-5 sm:p-6 animate-float z-30"
            style={{ animationDelay: "1s" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <CalendarCheck className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm font-semibold text-[#111827]">
                Attendance Overview
              </span>
            </div>
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={attendanceData} barGap={2}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="present"
                  fill="#6D5DFC"
                  radius={[4, 4, 0, 0]}
                  barSize={14}
                />
                <Bar
                  dataKey="absent"
                  fill="#F8B4D9"
                  radius={[4, 4, 0, 0]}
                  barSize={14}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Card 4: Payroll Summary */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 3 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotate: 3 }
                : { opacity: 0, y: 60 }
            }
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute right-[5%] sm:right-[12%] bottom-8 sm:bottom-20 w-[220px] sm:w-[240px] landing-card p-5 sm:p-6 animate-float-delayed z-20"
            style={{ animationDelay: "2s" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#F8B4D9]/20 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-[#E879A8]" />
              </div>
              <span className="text-sm font-semibold text-[#111827]">
                Payroll Summary
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#6B7280]">Total Payroll</span>
                <span className="text-sm font-bold text-[#111827]">
                  $284,500
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6D5DFC] to-[#B794F4]"
                  style={{ width: "78%" }}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#6B7280]">Processed</span>
                <span className="text-xs font-medium text-emerald-500">
                  78% complete
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
