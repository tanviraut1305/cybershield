import React from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Server, 
  ShieldCheck, 
  ArrowRight, 
  Activity, 
  BrainCircuit,
  Zap,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import { useSecurity } from '../context/SecurityContext';
import { KPICard } from '../components/common/KPICard';
import { SeverityBadge, StatusBadge } from '../components/common/StatusBadge';

export const DashboardView: React.FC = () => {
  const { 
    currentKPIs, 
    threats, 
    devices, 
    setNavigation, 
    setSelectedThreat,
    setSelectedIncident
  } = useSecurity();

  // Mock time-series traffic graph data
  const trafficData = [
    { time: '09:00', normal: 1200, suspicious: 45, critical: 2 },
    { time: '09:10', normal: 1350, suspicious: 60, critical: 3 },
    { time: '09:20', normal: 1100, suspicious: 95, critical: 8 },
    { time: '09:30', normal: 1400, suspicious: 140, critical: 12 },
    { time: '09:40', normal: 1250, suspicious: 380, critical: 47 }, // Burst spike!
    { time: '09:50', normal: 1500, suspicious: 180, critical: 14 },
    { time: '10:00', normal: 1420, suspicious: 85, critical: 4 },
  ];

  // Threat Distribution Donut Data
  const pieData = [
    { name: 'Brute Force', value: 35, color: '#ef4444' },
    { name: 'DDoS', value: 25, color: '#f97316' },
    { name: 'Malware', value: 15, color: '#f59e0b' },
    { name: 'Port Scanning', value: 10, color: '#3b82f6' },
    { name: 'Credential Attack', value: 10, color: '#8b5cf6' },
    { name: 'Data Exfiltration', value: 5, color: '#06b6d4' },
  ];

  // Threat Severity Bar Data
  const severityData = [
    { severity: 'Critical', count: threats.filter(t => t.severity === 'Critical').length, color: '#ef4444' },
    { severity: 'High', count: threats.filter(t => t.severity === 'High').length, color: '#f97316' },
    { severity: 'Medium', count: threats.filter(t => t.severity === 'Medium').length, color: '#f59e0b' },
    { severity: 'Low', count: threats.filter(t => t.severity === 'Low').length, color: '#38bdf8' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Key Headline Banner - Don't just detect. Predict & Prevent. */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/90 border border-cyan-800 text-cyan-300 text-xs font-mono mb-2">
              <Zap className="w-3.5 h-3.5 text-cyan-400 fill-current animate-pulse" />
              <span>NEXT-GEN PREVENTIVE SOC ARCHITECTURE</span>
            </div>
            <h1 className="text-xl lg:text-2xl font-black text-white tracking-tight">
              &quot;Don&apos;t just detect the attack. Predict what happens next. Prevent it before it becomes an incident.&quot;
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Continuous neural telemetry analysis detects early behavioral anomalies, forecasts attack stage progression, and recommends automated risk reduction rules.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => setNavigation('prevention-center')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-950 transition-all flex items-center space-x-2"
            >
              <span>Launch Prevention Center</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Active Threats"
          value={currentKPIs.activeThreats}
          change={currentKPIs.activeThreatsChange}
          icon={ShieldAlert}
          colorTheme="rose"
        />
        <KPICard
          title="Critical Incidents"
          value={currentKPIs.criticalIncidents}
          change={currentKPIs.criticalIncidentsChange}
          icon={AlertTriangle}
          colorTheme="amber"
        />
        <KPICard
          title="Devices Monitored"
          value={currentKPIs.devicesMonitored}
          change={0.4}
          changeLabel="99.8% Uptime"
          icon={Server}
          colorTheme="cyan"
        />
        <KPICard
          title="Threats Prevented"
          value={currentKPIs.threatsPrevented}
          change={currentKPIs.threatsPreventedChange}
          icon={ShieldCheck}
          colorTheme="emerald"
          badgeText="87.4% SUCCESS"
        />
      </div>

      {/* Main Dashboard Section A & B: Live Threat Monitor & Threat Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Threat Monitor Chart */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>Live Security Event Telemetry Stream</span>
              </h2>
              <p className="text-xs text-slate-400">Real-time network packet frequency & anomaly detection</p>
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold animate-pulse">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> LIVE MONITORING
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNormal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSuspicious" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                  itemStyle={{ fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="normal" stroke="#38bdf8" fillOpacity={1} fill="url(#colorNormal)" name="Normal Activity" />
                <Area type="monotone" dataKey="suspicious" stroke="#f59e0b" fillOpacity={1} fill="url(#colorSuspicious)" name="Suspicious Activity" />
                <Area type="monotone" dataKey="critical" stroke="#ef4444" fillOpacity={1} fill="url(#colorCritical)" name="Critical Anomaly" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Normal Activity
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Suspicious Anomaly
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Critical Attack Spike
            </span>
          </div>
        </div>

        {/* Threat Distribution Donut */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-indigo-400" />
              <span>Attack Vector Distribution</span>
            </h2>
            <p className="text-xs text-slate-400">Classified threat taxonomy</p>
          </div>

          <div className="h-52 w-full my-auto flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#090d16" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center space-x-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Active Threats & Severity Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Active Threats List */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                <span>Top Active Threats Under AI Analysis</span>
              </h2>
              <p className="text-xs text-slate-400">Click any threat to view AI predictions & preventive actions</p>
            </div>
            <button
              onClick={() => setNavigation('incidents')}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              View All ({threats.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {threats.slice(0, 4).map((t) => (
              <div
                key={t.id}
                onClick={() => {
                  setSelectedThreat(t);
                  setSelectedIncident(t);
                  setNavigation('ai-analysis');
                }}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all duration-200 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:shadow-lg"
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl border shrink-0 ${
                    t.severity === 'Critical'
                      ? 'bg-rose-950/80 border-rose-800/80 text-rose-400'
                      : 'bg-amber-950/80 border-amber-800/80 text-amber-400'
                  }`}>
                    <ShieldAlert className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-white text-xs">{t.id}</span>
                      <SeverityBadge severity={t.severity} />
                      <StatusBadge status={t.status} />
                    </div>
                    <h3 className="text-xs font-bold text-slate-200 mt-1">{t.attackType} Attack</h3>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Source: <span className="text-slate-200">{t.sourceIp}</span> • Target: <span className="text-slate-200">{t.targetDevice}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end space-x-4 border-t md:border-t-0 border-slate-800/80 pt-2 md:pt-0">
                  <div className="text-left md:text-right font-mono">
                    <div className="text-[10px] text-slate-500">RISK SCORE</div>
                    <div className={`text-base font-black ${t.riskScore >= 80 ? 'text-rose-500' : 'text-amber-400'}`}>
                      {t.riskScore}/100
                    </div>
                  </div>

                  <button className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/60 border border-indigo-500/40 text-indigo-200 font-bold text-xs flex items-center space-x-1 transition-colors">
                    <span>AI Analysis</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Severity Breakdown Bar & Monitored Device Status */}
        <div className="space-y-6">
          {/* Severity Breakdown */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="pb-3 border-b border-slate-800 mb-3">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>Threat Severity Breakdown</span>
              </h2>
            </div>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="severity" stroke="#64748b" fontSize={10} fontFamily="monospace" />
                  <YAxis stroke="#64748b" fontSize={10} fontFamily="monospace" />
                  <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '10px', fontSize: '11px' }} />
                  <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]}>
                    {severityData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Monitored Devices Overview */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Monitored Devices</span>
              </h2>
              <button onClick={() => setNavigation('devices')} className="text-[11px] font-mono text-cyan-400 hover:underline">
                View All →
              </button>
            </div>

            <div className="space-y-2.5">
              {devices.slice(0, 3).map((d) => (
                <div key={d.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-200">{d.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{d.ipAddress} • {d.type}</div>
                  </div>
                  <SeverityBadge severity={d.riskLevel} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
