"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, Loader2, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

interface LoginFormProps {
  onBack: () => void;
  onSwitchToSignup: () => void;
}

export function LoginForm({ onBack, onSwitchToSignup }: LoginFormProps) {
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      console.log("Attempting login...", { email: formData.email });

      // Call the login function from AuthContext
      await login(formData.email, formData.password);

      // Success toast and redirect handled in AuthContext
    } catch (error: any) {
      console.error("Login error:", error);
      // Error toast already shown in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      style={{
        background: "var(--landing-bg)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      {/* Background Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(109,93,252,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(183,148,244,0.10) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(248,180,217,0.06) 0%, transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* Back to Home */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-6 left-6 z-20"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#6B7280] rounded-2xl glass transition-all duration-300 hover:text-[#6D5DFC] hover:shadow-lg hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </motion.div>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="landing-card p-10 sm:p-12">
          {/* Logo and Title */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center mb-5"
            >
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] shadow-xl shadow-[#6D5DFC]/25">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold gradient-text mb-2">GeoMark</h1>
            <h2 className="text-xl font-semibold text-[#111827] mb-1">
              Welcome Back
            </h2>
            <p className="text-[#6B7280] text-sm">
              Sign in to your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <Label
                htmlFor="login-email"
                className="text-sm font-semibold text-[#111827]"
              >
                Email Address
              </Label>
              <Input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                disabled={loading}
                required
                className="h-12 rounded-2xl border-gray-200 bg-[#FAFAFC] px-4 text-[#111827] placeholder:text-[#6B7280]/50 focus:border-[#6D5DFC] focus:ring-[#6D5DFC]/20 transition-all duration-200"
              />
            </motion.div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="login-password"
                  className="text-sm font-semibold text-[#111827]"
                >
                  Password
                </Label>
                <button
                  type="button"
                  className="text-xs text-[#6D5DFC] hover:text-[#5A4BD9] font-medium transition-colors duration-200"
                  disabled={loading}
                  onClick={() => toast.info("Password reset coming soon!")}
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                disabled={loading}
                required
                className="h-12 rounded-2xl border-gray-200 bg-[#FAFAFC] px-4 text-[#111827] placeholder:text-[#6B7280]/50 focus:border-[#6D5DFC] focus:ring-[#6D5DFC]/20 transition-all duration-200"
              />
            </motion.div>

            {/* Submit */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 h-12 px-8 text-sm font-semibold text-white rounded-2xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-lg shadow-[#6D5DFC]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#6D5DFC]/30 hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100 mt-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </motion.div>
          </form>

          {/* Switch to Signup */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-[#6B7280]">
              Don&apos;t have an account?{" "}
              <button
                onClick={onSwitchToSignup}
                className="text-[#6D5DFC] hover:text-[#5A4BD9] font-semibold transition-colors duration-200"
                disabled={loading}
              >
                Create Account
              </button>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
