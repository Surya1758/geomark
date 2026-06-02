"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        background: "var(--landing-bg)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      {/* Background Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(109,93,252,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(183,148,244,0.12) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/3 right-1/3 w-[300px] h-[300px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(248,180,217,0.1) 0%, transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full glass text-sm font-medium text-[#6D5DFC] shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6D5DFC] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6D5DFC]" />
          </span>
          Smart Employee Management Platform
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#111827] mb-8 max-w-5xl mx-auto leading-[1.1]"
        >
          Employee Management{" "}
          <br className="hidden sm:block" />
          Made{" "}
          <span
            className="italic gradient-text"
            style={{ fontWeight: 700 }}
          >
            Simple
          </span>{" "}
          and{" "}
          <span
            className="italic gradient-text"
            style={{ fontWeight: 700 }}
          >
            Intelligent
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-[#6B7280] mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Streamline employee tracking, automate payroll, monitor attendance in
          real-time, and drive performance — all from one beautifully designed
          platform.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/signup"
            className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-xl shadow-[#6D5DFC]/25 transition-all duration-300 hover:shadow-2xl hover:shadow-[#6D5DFC]/30 hover:scale-105"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <button className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#6D5DFC] rounded-2xl glass transition-all duration-300 hover:shadow-lg hover:scale-105">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6D5DFC]/10">
              <Play className="h-3.5 w-3.5 text-[#6D5DFC] ml-0.5" />
            </div>
            Book Demo
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-[#6B7280]/50">
            <span className="text-xs font-medium tracking-widest uppercase">
              Scroll
            </span>
            <div className="w-5 h-8 rounded-full border-2 border-[#6B7280]/20 flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1.5 h-1.5 rounded-full bg-[#6D5DFC]/40"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
