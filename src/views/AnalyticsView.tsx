import React from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from 'recharts';
import { useSecurity } from '../context/SecurityContext';

export const AnalyticsView: React.FC = () => {
  const { currentKPIs } = useSecurity();

  // Historical prevention metrics over time
  const monthlyData = [
    { month: 'May', detected: 85, prevented: 72 },
    { month: 'Jun', detected: 110, prevented: 98 },
    { month: 'Jul', detected: 140, prevented: 124 },
    { month: 'Aug (Current)', detected: 142, prevented: 126 },
  ];

  const responseTimeData = [
    { day: 'Mon', detectSec: 1.2, preventSec: 4.5 },
    { day: 'Tue', detectSec: 1.0, preventSec: 3.8 },
    { day: 'Wed', detectSec: 0.9, preventSec: 3.2 },
    { day: 'Thu', detectSec: 1.1, preventSec: 3.5 },
    { day: 'Fri', detectSec: 0.8, preventSec: 2.9 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Highlighted Headline KPI */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-800 text-emerald-300 text-xs font-mono mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>PREVENTION EFFICIENCY BENCHMARK</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Predictive SOC Performance & Prevention Analytics
            </h1>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Historical efficiency tracking, Mean Time To Detect (MTTD), Mean Time To Prevent (MTTP), and total prevented security breaches.
            </p>
          </div>

          {/* Highlight KPI Box */}
          <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-500/40 shadow-2xl flex flex-col items-center justify-center text-center">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              PREVENTION SUCCESS RATE
            </span>
            <div className="text-4xl font-black text-emerald-400 font-mono my-1 tracking-tight">
              {currentKPIs.preventionSuccessRate}%
            </div>
            <div className="text-xs text-slate-300 font-mono mt-1 flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Estimated Incidents Prevented: </span>
              <strong className="text-white font-extrabold">{currentKPIs.estimatedPreventedIncidents}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Threats Detected vs Threats Prevented Over Time */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="pb-3 border-b border-slate-800 mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span>Threats Detected vs Prevented Over Time</span>
              </h2>
              <p className="text-xs text-slate-400">Monthly breakdown of intercepted security events</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                <Area type="monotone" dataKey="detected" stroke="#f97316" fill="#f97316" fillOpacity={0.2} name="Threats Detected" />
                <Area type="monotone" dataKey="prevented" stroke="#10b981" fill="#10b981" fillOpacity={0.4} name="Threats Prevented" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Response Time (MTTD / MTTP) */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="pb-3 border-b border-slate-800 mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>Mean Response Latency (Seconds)</span>
              </h2>
              <p className="text-xs text-slate-400">Detection vs Prevention automated execution speed</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={responseTimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                <Bar dataKey="detectSec" fill="#06b6d4" name="Detection Time (s)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="preventSec" fill="#6366f1" name="Prevention Exec Time (s)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
