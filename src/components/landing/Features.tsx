"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Database,
  CalendarDays,
  MonitorCheck,
  CreditCard,
  Star,
  UserPlus,
} from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Employee Database",
    description:
      "Comprehensive employee profiles with documents, history, and organizational hierarchy.",
    color: "#6D5DFC",
  },
  {
    icon: CalendarDays,
    title: "Leave Management",
    description:
      "Streamlined leave requests, approvals, and balance tracking with custom policy support.",
    color: "#B794F4",
  },
  {
    icon: MonitorCheck,
    title: "Attendance Monitoring",
    description:
      "GPS-verified real-time attendance with geofencing, biometric integrations, and auto-reports.",
    color: "#6D5DFC",
  },
  {
    icon: CreditCard,
    title: "Payroll Processing",
    description:
      "Automated salary calculations, tax compliance, and seamless bank disbursements.",
    color: "#F8B4D9",
  },
  {
    icon: Star,
    title: "Performance Reviews",
    description:
      "360° feedback, goal tracking, OKR management, and data-driven performance assessments.",
    color: "#B794F4",
  },
  {
    icon: UserPlus,
    title: "Recruitment Tracking",
    description:
      "End-to-end hiring pipeline from job posting to onboarding with ATS integrations.",
    color: "#6D5DFC",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      ref={ref}
      className="py-24 sm:py-32 px-6 lg:px-8 landing-section"
      style={{
        background:
          "linear-gradient(180deg, var(--landing-bg) 0%, #F5F3FF 50%, var(--landing-bg) 100%)",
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
            Powerful Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-6 max-w-3xl mx-auto leading-tight">
            Everything You Need to{" "}
            <span className="gradient-text">Manage Your Team</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            A comprehensive suite of tools designed for modern HR teams and
            growing organizations.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative landing-card p-8 overflow-hidden cursor-default"
            >
              {/* Subtle gradient highlight on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at top right, ${feature.color}08, transparent 60%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${feature.color}12`,
                  }}
                >
                  <feature.icon
                    className="w-5 h-5"
                    style={{ color: feature.color }}
                  />
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
