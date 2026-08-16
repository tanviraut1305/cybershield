import React from 'react';
import { 
  Clock, 
  Server, 
  Terminal
} from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { SeverityBadge, StatusBadge } from '../components/common/StatusBadge';

export const IncidentDetailsView: React.FC = () => {
  const { selectedIncident, threats, addToast } = useSecurity();

  const incident = selectedIncident || threats[0];

  const handleAction = (actionName: string) => {
    addToast({
      type: 'success',
      title: `Rapid Action Triggered: ${actionName}`,
      message: `Executed ${actionName} on target asset ${incident.targetDevice}. Policy synced with perimeter firewall.`
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Incident Header Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono font-black text-white text-lg">{incident.id}</span>
              <SeverityBadge severity={incident.severity} />
              <StatusBadge status={incident.status} />
            </div>
            <h1 className="text-xl font-black text-white tracking-tight">
              {incident.attackType} Attack Forensics & Response Overview
            </h1>
            <p className="text-xs text-slate-300 font-mono mt-1">
              Source IP: <span className="text-cyan-400 font-bold">{incident.sourceIp}</span> ({incident.sourceGeo}) • Target Asset: <span className="text-cyan-400 font-bold">{incident.targetDevice}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleAction('BLOCK SOURCE')}
              className="px-3 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-mono font-bold transition-colors"
            >
              [ BLOCK SOURCE ]
            </button>
            <button
              onClick={() => handleAction('ISOLATE DEVICE')}
              className="px-3 py-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-mono font-bold transition-colors"
            >
              [ ISOLATE DEVICE ]
            </button>
            <button
              onClick={() => handleAction('ENABLE RATE LIMIT')}
              className="px-3 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-mono font-bold transition-colors"
            >
              [ ENABLE RATE LIMIT ]
            </button>
            <button
              onClick={() => handleAction('MARK AS CONTAINED')}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-mono font-extrabold shadow-lg shadow-emerald-950 transition-colors"
            >
              [ MARK AS CONTAINED ]
            </button>
          </div>
        </div>
      </div>

      {/* Forensics Attack Timeline */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="pb-3 border-b border-slate-800 mb-6">
          <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>Forensics & Containment Timeline</span>
          </h2>
          <p className="text-xs text-slate-400">Chronological incident events from detection to containment</p>
        </div>

        <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
          {incident.timeline.map((step, idx) => (
            <div key={idx} className="relative pl-10">
              <div className={`absolute left-2.5 top-1 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 ${
                step.status === 'mitigated' || step.status === 'completed'
                  ? 'bg-emerald-400 border-slate-950'
                  : step.status === 'current'
                  ? 'bg-rose-500 border-slate-950 animate-ping'
                  : 'bg-amber-400 border-slate-950'
              }`} />

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div className="flex items-center justify-between font-mono mb-1">
                  <span className="font-bold text-white text-sm">{step.title}</span>
                  <span className="text-slate-500 text-[11px]">{step.timestamp}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{step.description}</p>
                {step.actor && (
                  <span className="mt-2 inline-block text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                    Actor: {step.actor}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Forensics Evidence Payload & Affected Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Raw Forensic Log Payload */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="pb-3 border-b border-slate-800 mb-4 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Raw Forensics Packet Payload</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500">HEX / JSON VIEW</span>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`{
  "incident_id": "${incident.id}",
  "timestamp": "${incident.timestamp}",
  "source_ip": "${incident.sourceIp}",
  "target_asset": "${incident.targetDevice}",
  "attack_vector": "${incident.attackType}",
  "risk_score": ${incident.riskScore},
  "cve_ref": ["CVE-2026-3011", "NIST-SP-800-61"],
  "heuristics": {
    "velocity_req_per_sec": 47,
    "tor_exit_node": true,
    "baseline_deviation": "+410%"
  }
}`}
          </pre>
        </div>

        {/* Affected Assets Summary */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="pb-3 border-b border-slate-800 mb-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              <span>Affected System Assets</span>
            </h3>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">{incident.targetDevice}</span>
                <span className="text-[10px] text-slate-500">192.168.10.45 • Web Server</span>
              </div>
              <span className="text-rose-400 font-bold">PRIMARY TARGET</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Core Database Cluster</span>
                <span className="text-[10px] text-slate-500">192.168.10.100 • Database</span>
              </div>
              <span className="text-amber-400 font-bold">SECONDARY RISK</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
