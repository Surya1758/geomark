"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UserCheck, CalendarClock, Wallet } from "lucide-react";

const benefits = [
  {
    icon: UserCheck,
    title: "Employee Records",
    description:
      "Centralize all employee data — profiles, documents, and history — in one secure, searchable database.",
    gradient: "from-[#6D5DFC] to-[#B794F4]",
    bgAccent: "bg-[#6D5DFC]/5",
  },
  {
    icon: CalendarClock,
    title: "Attendance Tracking",
    description:
      "Real-time GPS-based check-ins with automated timesheets, late alerts, and comprehensive attendance reports.",
    gradient: "from-[#B794F4] to-[#F8B4D9]",
    bgAccent: "bg-[#B794F4]/5",
  },
  {
    icon: Wallet,
    title: "Payroll Automation",
    description:
      "Automate salary calculations, tax deductions, and disbursements with seamless integrations to your banking systems.",
    gradient: "from-[#F8B4D9] to-[#6D5DFC]",
    bgAccent: "bg-[#F8B4D9]/5",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="benefits"
      ref={ref}
      className="py-24 sm:py-32 px-6 lg:px-8 landing-section"
      style={{
        background: "var(--landing-bg)",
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
            Why GeoMark
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-6 max-w-3xl mx-auto leading-tight">
            Trusted Innovation for Modern{" "}
            <span className="gradient-text">Workforce Management</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Everything you need to manage your workforce efficiently, all in one
            platform.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="landing-card p-8 sm:p-10 group cursor-default"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                style={{
                  boxShadow: `0 8px 24px rgba(109, 93, 252, 0.2)`,
                }}
              >
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">
                {benefit.title}
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
