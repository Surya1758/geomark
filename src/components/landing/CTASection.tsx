"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 px-6 lg:px-8 landing-section"
      style={{
        background: "var(--landing-bg)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[32px] px-8 sm:px-16 py-16 sm:py-20 text-center"
          style={{
            background:
              "linear-gradient(135deg, #6D5DFC 0%, #B794F4 40%, #F8B4D9 100%)",
          }}
        >
          {/* Decorative Blobs */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto leading-tight">
              Transform Your Workforce Management Today
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
              Join thousands of companies already using GeoMark to build better
              workplaces. Start free, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#6D5DFC] bg-white rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <button className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl border-2 border-white/30 transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105">
                <Calendar className="h-4 w-4" />
                Schedule Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
