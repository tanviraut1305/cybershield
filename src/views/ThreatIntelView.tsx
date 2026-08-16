import React from 'react';
import { Globe, ShieldAlert, Database } from 'lucide-react';
import { GeoThreatMap } from '../components/visual/GeoThreatMap';

export const ThreatIntelView: React.FC = () => {

  const maliciousIps = [
    { ip: '185.220.101.21', country: 'Germany (Tor)', category: 'Brute Force / Hydra', risk: 95, status: 'BLOCKED' },
    { ip: '103.14.26.180', country: 'Singapore', category: 'DDoS / Botnet', risk: 88, status: 'MONITORING' },
    { ip: '45.154.255.88', country: 'Romania', category: 'Malware C2 Server', risk: 91, status: 'BLOCKED' },
    { ip: '222.186.30.112', country: 'China', category: 'Credential Harvesting', risk: 84, status: 'FLAGGED' },
    { ip: '198.51.100.44', country: 'United States', category: 'Port Scanner', risk: 62, status: 'MONITORING' },
  ];

  const cveList = [
    { cve: 'CVE-2026-3011', title: 'OpenSSH Remote Code Execution Vulnerability', severity: 'Critical', score: 9.8 },
    { cve: 'CVE-2026-1402', title: 'Nginx Rate Limiting Bypass Flaw', severity: 'High', score: 8.4 },
    { cve: 'CVE-2025-8890', title: 'PostgreSQL Unauthenticated Buffer Overflow', severity: 'Critical', score: 9.6 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Title Banner */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            <span>Global Threat Intelligence & Indicators of Compromise (IOC)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Global adversary mapping, malicious IP feeds, Tor exit node lists, and active CVE vulnerability database
          </p>
        </div>
      </div>

      {/* Geographic Threat Map */}
      <GeoThreatMap />

      {/* Malicious IP Blacklist & Active CVE Database */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Malicious IP Feed */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <span>High-Risk Malicious IP Feeds</span>
            </h2>
            <span className="text-[10px] font-mono text-cyan-400">UPDATED REAL-TIME</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                  <th className="py-2.5 px-3">IP Address</th>
                  <th className="py-2.5 px-3">Origin / Subnet</th>
                  <th className="py-2.5 px-3">Threat Taxonomy</th>
                  <th className="py-2.5 px-3">Risk Rating</th>
                  <th className="py-2.5 px-3 text-right">Firewall Policy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {maliciousIps.map((m) => (
                  <tr key={m.ip} className="hover:bg-slate-950/80 transition-colors">
                    <td className="py-3 px-3 text-white font-bold">{m.ip}</td>
                    <td className="py-3 px-3 text-slate-300">{m.country}</td>
                    <td className="py-3 px-3 text-slate-400">{m.category}</td>
                    <td className="py-3 px-3 font-bold text-rose-400">{m.risk}/100</td>
                    <td className="py-3 px-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.status === 'BLOCKED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CVE Vulnerability Feeds */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="pb-3 border-b border-slate-800 mb-4">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>Active CVE Vulnerabilities</span>
            </h2>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {cveList.map((c) => (
              <div key={c.cve} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-cyan-400 font-bold mb-1">
                  <span>{c.cve}</span>
                  <span className="text-rose-400">CVSS {c.score}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-snug">{c.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
