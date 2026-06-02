"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Analytics", href: "#analytics" },
  { label: "Integrations", href: "#integrations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong shadow-[0_2px_20px_rgba(109,93,252,0.08)]"
          : "bg-transparent"
      }`}
      style={{ fontFamily: "var(--font-outfit)" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] shadow-lg shadow-[#6D5DFC]/20 transition-transform duration-300 group-hover:scale-110">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#111827]">
            GeoMark
          </span>
        </Link>

        {/* Nav Links - Hidden on mobile */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-[#6B7280] rounded-xl transition-all duration-200 hover:text-[#6D5DFC] hover:bg-[#6D5DFC]/5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-flex px-5 py-2.5 text-sm font-medium text-[#6B7280] rounded-xl transition-all duration-200 hover:text-[#6D5DFC] hover:bg-[#6D5DFC]/5"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white rounded-2xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-lg shadow-[#6D5DFC]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#6D5DFC]/30 hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
