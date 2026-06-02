"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Briefcase,
  Loader2,
  ArrowLeft,
  ArrowRight,
  Info,
  Users,
  Shield,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

interface SignupFormProps {
  onBack?: () => void;
  onSwitchToLogin?: () => void;
}

function SignUpForm({ onBack, onSwitchToLogin }: SignupFormProps) {
  const { signupAsAdmin, signupAsEmployee } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    organization: "",
    department: "",
    role: "employee" as "employee" | "admin",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.organization
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password should be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      if (formData.role === "admin") {
        await signupAsAdmin(
          formData.name,
          formData.email,
          formData.password,
          formData.organization,
        );
      } else {
        await signupAsEmployee(
          formData.name,
          formData.email,
          formData.password,
          formData.organization,
          formData.department,
        );
      }
    } catch (error: any) {
      console.error(error);
      // Error toast handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "h-12 rounded-2xl border-gray-200 bg-[#FAFAFC] px-4 text-[#111827] placeholder:text-[#6B7280]/50 focus:border-[#6D5DFC] focus:ring-[#6D5DFC]/20 transition-all duration-200";

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-4 py-20 overflow-hidden"
      style={{
        background: "var(--landing-bg)",
        fontFamily: "var(--font-outfit)",
      }}
    >
      {/* Background Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/6 right-1/4 w-[500px] h-[500px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(109,93,252,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(248,180,217,0.10) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(183,148,244,0.06) 0%, transparent 70%)",
            animationDelay: "3s",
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
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                type: "spring",
                stiffness: 200,
              }}
              className="inline-flex items-center justify-center mb-5"
            >
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6D5DFC] to-[#B794F4] shadow-xl shadow-[#6D5DFC]/25">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold gradient-text mb-2">GeoMark</h1>
            <h2 className="text-xl font-semibold text-[#111827] mb-1">
              Create Your Account
            </h2>
            <p className="text-[#6B7280] text-sm">
              Get started with smart employee management
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="space-y-3"
            >
              <Label className="text-sm font-semibold text-[#111827]">
                Select Your Role
              </Label>
              <RadioGroup
                value={formData.role}
                onValueChange={(value: string) =>
                  setFormData({
                    ...formData,
                    role: value as "employee" | "admin",
                    organization: "",
                  })
                }
                disabled={loading}
              >
                <div
                  className={`flex items-center space-x-3 border-2 rounded-2xl p-4 cursor-pointer transition-all duration-200 ${
                    formData.role === "employee"
                      ? "border-[#6D5DFC] bg-[#6D5DFC]/5"
                      : "border-gray-200 hover:border-[#B794F4]/50 hover:bg-[#FAFAFC]"
                  }`}
                >
                  <RadioGroupItem
                    value="employee"
                    id="signup-employee"
                    className="text-[#6D5DFC] border-gray-300"
                  />
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        formData.role === "employee"
                          ? "bg-[#6D5DFC]/10"
                          : "bg-gray-100"
                      }`}
                    >
                      <Users
                        className={`w-4 h-4 ${
                          formData.role === "employee"
                            ? "text-[#6D5DFC]"
                            : "text-gray-400"
                        }`}
                      />
                    </div>
                    <Label
                      htmlFor="signup-employee"
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-semibold text-[#111827] text-sm">
                        Employee
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        Join an existing organization
                      </div>
                    </Label>
                  </div>
                </div>
                <div
                  className={`flex items-center space-x-3 border-2 rounded-2xl p-4 cursor-pointer transition-all duration-200 ${
                    formData.role === "admin"
                      ? "border-[#B794F4] bg-[#B794F4]/5"
                      : "border-gray-200 hover:border-[#B794F4]/50 hover:bg-[#FAFAFC]"
                  }`}
                >
                  <RadioGroupItem
                    value="admin"
                    id="signup-admin"
                    className="text-[#B794F4] border-gray-300"
                  />
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        formData.role === "admin"
                          ? "bg-[#B794F4]/10"
                          : "bg-gray-100"
                      }`}
                    >
                      <Shield
                        className={`w-4 h-4 ${
                          formData.role === "admin"
                            ? "text-[#B794F4]"
                            : "text-gray-400"
                        }`}
                      />
                    </div>
                    <Label
                      htmlFor="signup-admin"
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-semibold text-[#111827] text-sm">
                        Admin
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        Create a new organization
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </motion.div>

            {/* Full Name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <Label
                htmlFor="signup-name"
                className="text-sm font-semibold text-[#111827]"
              >
                Full Name <span className="text-[#F8B4D9]">*</span>
              </Label>
              <Input
                id="signup-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
                disabled={loading}
                required
                className={inputClasses}
              />
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="space-y-2"
            >
              <Label
                htmlFor="signup-email"
                className="text-sm font-semibold text-[#111827]"
              >
                Email Address <span className="text-[#F8B4D9]">*</span>
              </Label>
              <Input
                id="signup-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
                disabled={loading}
                required
                className={inputClasses}
              />
            </motion.div>

            {/* Organization Name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <Label
                htmlFor="signup-organization"
                className="text-sm font-semibold text-[#111827]"
              >
                Organization Name <span className="text-[#F8B4D9]">*</span>
              </Label>
              <Input
                id="signup-organization"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                placeholder={
                  formData.role === "admin"
                    ? "e.g., Acme Corporation"
                    : "e.g., Acme Corporation"
                }
                disabled={loading}
                required
                className={inputClasses}
              />
              <div className="flex items-start gap-2 mt-2 text-xs text-[#6B7280] bg-[#6D5DFC]/5 p-3 rounded-xl border border-[#6D5DFC]/10">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#6D5DFC]" />
                <p>
                  {formData.role === "admin"
                    ? "Choose a unique name for your organization. Employees will use this to join."
                    : "Enter the exact organization name provided by your admin. Names are case-insensitive."}
                </p>
              </div>
            </motion.div>

            {/* Department (Employee only) */}
            <AnimatePresence>
              {formData.role === "employee" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-2 overflow-hidden"
                >
                  <Label
                    htmlFor="signup-department"
                    className="text-sm font-semibold text-[#111827]"
                  >
                    Department{" "}
                    <span className="text-[#6B7280] text-xs font-normal">
                      (Optional)
                    </span>
                  </Label>
                  <Input
                    id="signup-department"
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    placeholder="e.g., Engineering, Sales, HR"
                    disabled={loading}
                    className={inputClasses}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="space-y-2"
            >
              <Label
                htmlFor="signup-password"
                className="text-sm font-semibold text-[#111827]"
              >
                Password <span className="text-[#F8B4D9]">*</span>
              </Label>
              <Input
                id="signup-password"
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="At least 6 characters"
                disabled={loading}
                required
                minLength={6}
                className={inputClasses}
              />
            </motion.div>

            {/* Confirm Password */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <Label
                htmlFor="signup-confirm-password"
                className="text-sm font-semibold text-[#111827]"
              >
                Confirm Password <span className="text-[#F8B4D9]">*</span>
              </Label>
              <Input
                id="signup-confirm-password"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Re-enter password"
                disabled={loading}
                required
                minLength={6}
                className={inputClasses}
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 h-12 px-8 text-sm font-semibold text-white rounded-2xl bg-gradient-to-r from-[#6D5DFC] to-[#B794F4] shadow-lg shadow-[#6D5DFC]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#6D5DFC]/30 hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100 mt-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </motion.div>
          </form>

          {/* Switch to Login */}
          {onSwitchToLogin && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-[#6B7280]">
                Already have an account?{" "}
                <button
                  onClick={onSwitchToLogin}
                  className="text-[#6D5DFC] hover:text-[#5A4BD9] font-semibold transition-colors duration-200"
                  disabled={loading}
                >
                  Sign In
                </button>
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export { SignUpForm };
export default SignUpForm;
