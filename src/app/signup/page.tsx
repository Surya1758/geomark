"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/employee");
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={{ background: "var(--landing-bg)" }}
      >
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#6D5DFC]" />
          <span
            className="text-sm text-[#6B7280]"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Loading...
          </span>
        </div>
      </div>
    );
  }

  return (
    <SignUpForm
      onBack={() => router.push("/")}
      onSwitchToLogin={() => router.push("/login")}
    />
  );
}
