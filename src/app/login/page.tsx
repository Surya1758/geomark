"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      console.log("User already logged in, redirecting...");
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
    <LoginForm
      onBack={() => router.push("/")}
      onSwitchToSignup={() => router.push("/signup")}
    />
  );
}
