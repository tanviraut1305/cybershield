import React, { useState } from 'react';
import { 
  Activity, 
  Zap, 
  Search, 
  Play, 
  Pause, 
  ArrowUpRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useSecurity } from '../context/SecurityContext';
import { SeverityBadge } from '../components/common/StatusBadge';

export const LiveMonitoringView: React.FC = () => {
  const { 
    logs, 
    devices, 
    simulateThreat, 
    filterSeverity, 
    setFilterSeverity, 
    filterAttackType, 
    setFilterAttackType,
    setSelectedThreat,
    setNavigation
  } = useSecurity();

  const [isStreaming, setIsStreaming] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState<string>('All');
  const [logSearch, setLogSearch] = useState('');

  // Mock live bandwidth data
  const bandwidthData = [
    { time: '09:41:00', rx: 420, tx: 180 },
    { time: '09:41:05', rx: 480, tx: 210 },
    { time: '09:41:10', rx: 920, tx: 450 }, // Spike
    { time: '09:41:15', rx: 1450, tx: 780 }, // Huge surge
    { time: '09:41:20', rx: 890, tx: 410 },
    { time: '09:41:25', rx: 510, tx: 230 },
  ];

  // Filter logs
  const filteredLogs = logs.filter(log => {
    if (filterSeverity !== 'All' && log.severity !== filterSeverity) return false;
    if (filterAttackType !== 'All' && !log.eventType.includes(filterAttackType.toUpperCase().replace(/\s+/g, '_'))) return false;
    if (selectedDevice !== 'All' && !log.destination.includes(selectedDevice)) return false;
    if (logSearch && !log.source.includes(logSearch) && !log.eventType.toLowerCase().includes(logSearch.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Title & Action Toolbar */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span>SOC Live Telemetry & Event Stream Inspection</span>
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold animate-pulse">
              STREAMING
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time packet inspection, anomalous request bursts, failed logins, and live bandwidth telemetry
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition-colors ${
              isStreaming 
                ? 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800' 
                : 'bg-amber-950 text-amber-300 border-amber-800'
            }`}
          >
            {isStreaming ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isStreaming ? 'Pause Stream' : 'Resume Stream'}</span>
          </button>

          <button
            onClick={simulateThreat}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-950 flex items-center space-x-1.5 active:scale-95 transition-transform"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>⚡ Simulate Threat</span>
          </button>
        </div>
      </div>

      {/* Network Bandwidth & Traffic Surge Graph */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              <span>Real-Time Bandwidth Surge Telemetry (Mbps)</span>
            </h2>
            <p className="text-xs text-slate-400">Inbound Rx / Outbound Tx traffic inspection</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="text-cyan-400 font-bold">Rx Inbound: 1.45 Gbps</span>
            <span className="text-indigo-400 font-bold">Tx Outbound: 780 Mbps</span>
          </div>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={bandwidthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} fontFamily="monospace" />
              <YAxis stroke="#64748b" fontSize={10} fontFamily="monospace" />
              <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '10px', fontSize: '11px' }} />
              <Line type="monotone" dataKey="rx" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 3 }} name="Inbound Rx (Mbps)" />
              <Line type="monotone" dataKey="tx" stroke="#6366f1" strokeWidth={2} strokeDasharray="3 3" name="Outbound Tx (Mbps)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Event Stream Table with Multi-Filters */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4 pb-4 border-b border-slate-800">
          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={logSearch}
              onChange={(e) => setLogSearch(e.target.value)}
              placeholder="Filter IP or payload..."
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 outline-none font-mono focus:border-cyan-500"
            />
          </div>

          {/* Severity Filter */}
          <div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none font-mono focus:border-cyan-500"
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical Only</option>
              <option value="High">High Only</option>
              <option value="Medium">Medium Only</option>
              <option value="Low">Low Only</option>
            </select>
          </div>

          {/* Attack Type Filter */}
          <div>
            <select
              value={filterAttackType}
              onChange={(e) => setFilterAttackType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none font-mono focus:border-cyan-500"
            >
              <option value="All">All Attack Vectors</option>
              <option value="Brute Force">Brute Force</option>
              <option value="DDoS">DDoS</option>
              <option value="Malware">Malware</option>
              <option value="Port Scanning">Port Scanning</option>
            </select>
          </div>

          {/* Device Filter */}
          <div>
            <select
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none font-mono focus:border-cyan-500"
            >
              <option value="All">All Devices</option>
              {devices.map(d => (
                <option key={d.id} value={d.ipAddress}>{d.name} ({d.ipAddress})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Streaming Log Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Source IP</th>
                <th className="py-2.5 px-3">Destination</th>
                <th className="py-2.5 px-3">Event Type</th>
                <th className="py-2.5 px-3">Risk Score</th>
                <th className="py-2.5 px-3">Severity</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-950/80 transition-colors group">
                  <td className="py-3 px-3 text-slate-400">{log.timestamp}</td>
                  <td className="py-3 px-3 text-slate-200 font-bold">{log.source}</td>
                  <td className="py-3 px-3 text-cyan-400">{log.destination}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 text-[10px]">
                      {log.eventType}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-bold">
                    <span className={log.riskScore >= 80 ? 'text-rose-400' : 'text-amber-400'}>
                      {log.riskScore}/100
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <SeverityBadge severity={log.severity} />
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => {
                        setSelectedThreat(useSecurity().threats[0]);
                        setNavigation('ai-analysis');
                      }}
                      className="px-2.5 py-1 rounded bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 border border-indigo-500/40 text-[11px] font-bold transition-colors"
                    >
                      Analyze
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
