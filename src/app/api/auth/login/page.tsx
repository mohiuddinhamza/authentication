"use client";

import React, { useState } from 'react';
import { Mail, Lock, Github, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { authClient } from "@/src/lib/auth-client"; 
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: authError } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard", // Where to go after success
    });

    if (authError) {
      setError(authError.message || "Invalid credentials. Please try again.");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  const handleGithubSignIn = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
    });
  };

  const handleGoogleSignIn = async ()=>{
    await authClient.signIn.social({
        provider : "google",
        callbackURL : "/dashboard"
    })
  }

  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4 selection:bg-cyan-500/30">
      {/* Background Aurora Glows (same as before) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-[1000px] grid lg:grid-cols-2 bg-[#18181b] rounded-2xl border border-white/5 overflow-hidden shadow-2xl"
      >
        {/* Left Side: Visual/Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#18181b] to-[#09090b] border-r border-white/5">
          <div>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-500 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <div className="w-5 h-5 bg-[#09090b] rounded-sm rotate-45" />
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tight leading-tight">
              Design the future <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                with precision.
              </span>
            </h1>
          </div>
          
          <div className="space-y-4">
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Securely access your projects with our next-gen authentication layer.
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-white tracking-tight">Welcome back</h2>
            <p className="text-slate-400 text-sm mt-2">Enter your credentials to access your account</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSignIn}>
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-widest">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full bg-[#09090b] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#09090b] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-cyan-400 disabled:bg-slate-700 disabled:cursor-not-allowed transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#18181b] px-2 text-slate-500 tracking-tighter">Or continue with</span></div>
          </div>

          <button 
            onClick={handleGithubSignIn}
            className="w-full bg-transparent border border-white/10 text-white py-3 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-3"
          >
            <Github className="w-5 h-5" />
            GitHub
          </button>

           <button 
            onClick={handleGoogleSignIn}
            className="w-full bg-transparent border border-white/10 text-white py-3 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-3"
          >
            <FcGoogle />
            Google
          </button>
          <p className=" mt-5 text-center text-slate-500 text-xs">Don't have an account? <a href="/api/auth/signup" className="text-cyan-400 hover:text-cyan-300 transition-colors">Sign up</a></p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;