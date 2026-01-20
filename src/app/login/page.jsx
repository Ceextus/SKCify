'use client';

import React, { useState, useEffect } from 'react';
import { useSiteConfig } from '@/src/context/SiteConfigContext';
import { useRouter } from 'next/navigation';
import { Lock, LogIn, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const { login, isAuthenticated, isLoaded } = useSiteConfig();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoaded && isAuthenticated) {
      router.push('/settings');
    }
  }, [isLoaded, isAuthenticated, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate a tiny delay for premium feel
    setTimeout(() => {
      const result = login(password);
      if (result.success) {
        router.push('/settings');
      } else {
        setError(result.message);
        setLoading(false);
      }
    }, 800);
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-base flex items-center justify-center p-6 font-poppins relative overflow-hidden text-text-base">
      {/* Dynamic Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          {/* Subtle Shine Effect */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6 shadow-inner transform transition-transform duration-500 group-hover:scale-110">
              <Lock size={36} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Admin Portal</h1>
            <p className="text-white/40 text-sm">Secure access to your website settings</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group/input">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-white placeholder-white/20"
                />
                <LogIn className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-primary transition-colors" size={20} />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-primary text-white font-bold rounded-2xl hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-2xl shadow-primary/30 disabled:opacity-50 disabled:scale-100"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Enter Dashboard <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-white/20 text-xs">
              MeezTreats © 2026 • Exclusive Restaurant Access
            </p>
          </div>
        </div>

        {/* Floating Hint (Can be removed in production) */}
        <div className="mt-6 flex justify-center">
           <div className="px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/5 text-[10px] text-white/30 uppercase tracking-widest">
             Default Pass: <span className="text-white/60 font-bold">admin123</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
