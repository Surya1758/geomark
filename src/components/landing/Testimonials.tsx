"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "HR Director",
    company: "TechFlow Inc.",
    quote:
      "GeoMark transformed how we manage our 500+ employees. The attendance tracking alone saved us 20 hours per week. The analytics dashboard is incredibly insightful.",
    rating: 5,
    avatarGradient: "from-[#6D5DFC] to-[#B794F4]",
  },
  {
    name: "Michael Rivera",
    role: "Operations Manager",
    company: "CloudScale Solutions",
    quote:
      "The payroll automation is a game-changer. What used to take our team 3 days now happens automatically with zero errors. Best investment we've made this year.",
    rating: 5,
    avatarGradient: "from-[#B794F4] to-[#F8B4D9]",
  },
  {
    name: "Priya Sharma",
    role: "Chief People Officer",
    company: "InnovateTech",
    quote:
      "We evaluated 12 different platforms before choosing GeoMark. The GPS-based attendance and the modern, intuitive interface made it an easy decision for our distributed team.",
    rating: 5,
    avatarGradient: "from-[#F8B4D9] to-[#6D5DFC]",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-6 max-w-3xl mx-auto leading-tight">
            Loved by{" "}
            <span className="gradient-text">HR Teams Worldwide</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            See what industry leaders say about transforming their workforce
            management with GeoMark.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="landing-card p-8 flex flex-col cursor-default"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#6B7280] leading-relaxed mb-8 flex-1 text-sm">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${testimonial.avatarGradient} flex items-center justify-center text-white font-bold text-sm shadow-md`}
                >
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
