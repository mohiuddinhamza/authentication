"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, LogOut, User, Zap } from 'lucide-react';
import { authClient } from "@/src/lib/auth-client";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/api/auth/login");
        },
      },
    });
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4"
    >
      <div className="w-full max-w-7xl bg-[#18181b]/80 backdrop-blur-md border border-white/5 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl">
        {/* Logo Section */}
        <Link href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-500 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:scale-110 transition-transform">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-white font-bold tracking-tight text-lg hidden sm:block">
            Nexus<span className="text-cyan-400">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "Docs", "Pricing", "Showcase"].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Action Buttons / User Menu */}
        <div className="flex items-center gap-4">
          {!isPending && !session ? (
            <>
              <Link 
                href="/api/auth/login" 
                className="text-sm font-medium text-white hover:text-cyan-400 transition-colors"
              >
                Sign In
              </Link>
              <Link 
                href="/api/auth/signup" 
                className="bg-white text-black text-sm font-bold px-5 py-2 rounded-xl hover:bg-cyan-400 transition-all active:scale-95"
              >
                Join Now
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3 bg-[#09090b] border border-white/10 rounded-xl px-3 py-1.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
                  <User className="w-3 h-3 text-white" />
                </div>
                <span className="text-xs font-medium text-slate-300 hidden sm:inline-block">
                  {session?.user?.name?.split(' ')[0] || "User"}
                </span>
              </div>
              <div className="h-4 w-[1px] bg-white/10 mx-1" />
              <button 
                onClick={handleSignOut}
                className="text-slate-500 hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;