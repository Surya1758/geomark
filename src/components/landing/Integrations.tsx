"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const integrations = [
  { name: "Slack", color: "#E01E5A", angle: 0 },
  { name: "Google", color: "#4285F4", angle: 60 },
  { name: "Teams", color: "#6264A7", angle: 120 },
  { name: "Zoom", color: "#2D8CFF", angle: 180 },
  { name: "Notion", color: "#111827", angle: 240 },
  { name: "Jira", color: "#0052CC", angle: 300 },
];

export default function Integrations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const radius = 160;

  return (
    <section
      id="integrations"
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
            Integrations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-6 max-w-3xl mx-auto leading-tight">
            Connect All Your Tools{" "}
            <span className="gradient-text">In One Place</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Seamlessly integrate with the tools your team already loves and
            uses every day.
          </p>
        </motion.div>

        {/* Integration Hub */}
        <div className="flex items-center justify-center">
          <div className="relative w-[360px] h-[360px] sm:w-[420px] sm:h-[420px]">
            {/* Animated Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-[#6D5DFC]/10 animate-spin-slow"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] rounded-full border border-[#B794F4]/10"
                style={{ animation: "pulse-ring 4s ease-in-out infinite" }}
              />
            </div>

            {/* Center Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] flex items-center justify-center shadow-2xl shadow-[#6D5DFC]/30">
                <span className="text-white text-2xl sm:text-3xl font-bold">
                  G
                </span>
              </div>
            </motion.div>

            {/* SVG Connector Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 420 420"
            >
              {integrations.map((integration, index) => {
                const angleRad = (integration.angle * Math.PI) / 180;
                const cx = 210;
                const cy = 210;
                const x = cx + radius * Math.cos(angleRad);
                const y = cy + radius * Math.sin(angleRad);
                return (
                  <line
                    key={`line-${index}`}
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke={integration.color}
                    strokeWidth="1"
                    strokeDasharray="6 4"
                    opacity="0.2"
                    style={{
                      animation: `connector-pulse 3s ease-in-out ${index * 0.5}s infinite`,
                    }}
                  />
                );
              })}
            </svg>

            {/* Integration Icons */}
            {integrations.map((integration, index) => {
              const angleRad = (integration.angle * Math.PI) / 180;
              const x = 50 + (radius / 210) * 50 * Math.cos(angleRad);
              const y = 50 + (radius / 210) * 50 * Math.sin(angleRad);

              return (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0 }
                  }
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                >
                  <div className="group relative">
                    <div
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white flex flex-col items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer"
                      style={{
                        border: `1.5px solid ${integration.color}20`,
                      }}
                    >
                      <div
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-white text-xs sm:text-sm font-bold"
                        style={{ background: integration.color }}
                      >
                        {integration.name.charAt(0)}
                      </div>
                    </div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs font-medium text-[#6B7280] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {integration.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
