"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Success
      toast.success("Welcome back! 🎉", {
        description: "You've been successfully logged in. Redirecting to dashboard...",
        duration: 3000,
      });
      
      // Navigate to dashboard after delay
      setTimeout(() => {
        router.push("/planner/dashboard");
      }, 1500);
      
    } catch (error) {
      toast.error("Invalid credentials. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[160px] opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md mx-4"
      >
        <div className="bg-[#141414] rounded-2xl border border-[#2A2A2A] p-8 md:p-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="relative w-16 h-10">
              {isMounted && (
                <Image
                  src="/logo.png"
                  alt="T.O.S.E Logo"
                  fill
                  className="object-contain"
                  sizes="40px"
                />
              )}
            </div>
          </Link>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              Log In
            </h2>
            <p className="text-sm text-[#9A9A9A] mt-1">
              Welcome back! Log in to your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#9A9A9A] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A5A5A]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-[#9A9A9A]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#C9973A] hover:text-gold-light transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A5A5A]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-12 py-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl text-white placeholder:text-[#5A5A5A] focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5A5A5A] hover:text-[#9A9A9A] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)",
              }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                  Logging in...
                </div>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Log In <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2A2A2A]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-4 bg-[#141414] text-[#5A5A5A]">or</span>
            </div>
          </div>

          <p className="text-center text-sm text-[#9A9A9A]">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-gold hover:text-gold-light transition-colors font-medium"
            >
              Create one now
            </Link>
          </p>

          {/* Demo Credentials */}
          <div className="mt-4 p-3 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A]">
            <p className="text-xs text-[#5A5A5A] text-center">
              Demo: <span className="text-[#9A9A9A]">demo@tose.com</span>{" "}
              <span className="text-[#5A5A5A]">·</span>{" "}
              <span className="text-[#9A9A9A]">password</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}