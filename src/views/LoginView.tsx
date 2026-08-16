import React, { useState } from 'react';
import { Shield, Lock, User, ArrowRight, Activity, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';

export const LoginView: React.FC = () => {
  const { login } = useSecurity();
  const [email, setEmail] = useState('alex.mercer@cybershield.sec');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      login();
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 relative overflow-hidden">
      {/* Dark SOC Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto py-4 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <span className="font-extrabold text-lg text-white tracking-tight">CyberShield</span>
        </div>

        {/* Security Status Indicator */}
        <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 rounded-full px-3 py-1 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-400">SOC Node Status:</span>
          <span className="text-emerald-400 font-mono font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> SECURE (99.8% Uptime)
          </span>
        </div>
      </div>

      {/* Center Authentication Card */}
      <div className="max-w-md w-full mx-auto my-auto z-10">
        <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl relative">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-950/80">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Security Operations Center
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              CyberShield – Predictive Threat Detection & Prevention Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-medium text-slate-300 mb-1.5 uppercase">
                Security Identity / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-xs rounded-xl pl-10 pr-4 py-3 outline-none transition-all font-mono"
                  placeholder="admin@cybershield.sec"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-medium text-slate-300 mb-1.5 uppercase">
                Access Token / Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-slate-100 text-xs rounded-xl pl-10 pr-4 py-3 outline-none transition-all font-mono"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            {/* Quick Demo Pre-fill helper */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-cyan-500 hover:from-cyan-500 hover:to-indigo-500 text-white font-extrabold text-xs tracking-wide shadow-lg shadow-cyan-950/80 transition-all flex items-center justify-center space-x-2 group active:scale-98"
              >
                {isLoading ? (
                  <span className="animate-pulse">Authenticating clearance...</span>
                ) : (
                  <>
                    <span>Enter SOC Dashboard</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Hackathon Demo Access Note */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 text-center">
            <p className="text-[11px] text-slate-500 font-mono">
              [ Hackathon Presentation Mode ] Level 3 Security Clearance Active
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center text-xs text-slate-500 py-4 font-mono z-10">
        CyberShield Predictive SOC Framework • Enterprise Cyber Defense Prototype
      </div>
    </div>
  );
};
