import React, { useState } from 'react';
import { Shield, Search, Bell, User, Zap, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export const Header: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    currentKPIs, 
    simulateThreat, 
    toasts, 
    setNavigation,
    logout
  } = useSecurity();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-40 px-4 lg:px-6 py-3 flex items-center justify-between shadow-xl">
      {/* Brand Logo & System Status */}
      <div className="flex items-center space-x-4">
        <div 
          onClick={() => setNavigation('overview')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                CyberShield
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono uppercase font-semibold bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
                PRO-SOC v4.2
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Predictive Threat Detection & Prevention</p>
          </div>
        </div>

        {/* System Health Badge */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-900/80 border border-slate-800 rounded-full px-3 py-1 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-300 font-medium">SOC Status:</span>
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Operational ({currentKPIs.monitoredUptime}% SLA)
          </span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md mx-4 hidden lg:block">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IP, Threat ID (e.g. THR-2048), Device, CVE..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 text-slate-200 text-xs rounded-xl pl-10 pr-4 py-2 outline-none transition-all placeholder:text-slate-500 font-mono shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Action Buttons & Profile */}
      <div className="flex items-center space-x-3">
        {/* Simulate Threat Quick Trigger */}
        <button
          onClick={simulateThreat}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all active:scale-95"
          title="Inject dynamic mock threat to test live SOC prevention pipeline"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">Simulate Threat</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {toasts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center animate-bounce">
                {toasts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-200">Recent SOC Alerts</span>
                <span className="text-[10px] text-cyan-400 font-mono">{toasts.length} Active</span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {toasts.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">No unread security alerts</p>
                ) : (
                  toasts.map(t => (
                    <div key={t.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                      <div className="flex items-center justify-between text-amber-400 font-semibold mb-1">
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> {t.title}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{t.timestamp}</span>
                      </div>
                      <p className="text-slate-300 text-[11px] leading-tight">{t.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2 pl-2 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300 font-bold text-xs">
              <User className="w-4 h-4" />
            </div>
            <div className="text-left hidden md:block">
              <div className="text-xs font-semibold text-slate-200 leading-none">Admin (Alex Mercer)</div>
              <div className="text-[10px] text-cyan-400 font-mono leading-none mt-0.5">Tier 3 Cyber Sec</div>
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 p-2 text-xs">
              <div className="px-3 py-2 border-b border-slate-800">
                <p className="text-slate-200 font-bold">Alex Mercer</p>
                <p className="text-slate-400 text-[10px]">alex.mercer@cybershield.sec</p>
              </div>
              <button 
                onClick={() => { setNavigation('settings'); setShowProfileMenu(false); }}
                className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors mt-1"
              >
                SOC Configuration
              </button>
              <button 
                onClick={() => { logout(); setShowProfileMenu(false); }}
                className="w-full text-left px-3 py-2 text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors mt-1 font-semibold"
              >
                Sign Out SOC Session
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
