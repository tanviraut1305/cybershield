import React from 'react';
import { 
  BrainCircuit, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  Cpu, 
  Clock
} from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { RiskMeter } from '../components/common/RiskMeter';
import { SeverityBadge, StatusBadge } from '../components/common/StatusBadge';
import { AttackProgressionTimeline } from '../components/visual/AttackProgressionTimeline';

export const AIThreatAnalysisView: React.FC = () => {
  const { selectedThreat, setNavigation, setSelectedIncident } = useSecurity();

  const threat = selectedThreat || {
    id: 'THR-2048',
    timestamp: '2026-08-16 09:41:02',
    sourceIp: '185.220.101.21',
    sourceGeo: 'Frankfurt, DE (Tor Exit Node)',
    targetDevice: 'Primary Web Server',
    targetDeviceId: 'dev-01',
    attackType: 'Brute Force' as const,
    riskScore: 91,
    severity: 'Critical' as const,
    status: 'Under Analysis' as const,
    confidenceScore: 96,
    predictedAttack: 'Credential Compromise & Lateral Movement',
    predictionWindow: '5–10 minutes',
    currentStage: 'Repeated Login Attempts',
    predictedStage: 'Credential Compromise',
    flaggedReasons: [
      '47 failed login attempts detected within 90 seconds',
      'Inbound authentication requests originating from known Tor exit node IP (185.220.101.21)',
      'Abnormal request frequency exceeding historical baseline by +410%',
      'Targeting high-privilege service accounts (admin, sys_backup, root)',
      'Sequential password guessing patterns detected across multiple auth endpoints'
    ],
    recommendedActions: [],
    timeline: []
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-indigo-600/30 border border-indigo-500/50 text-indigo-300 shadow-lg shadow-indigo-950 shrink-0">
              <BrainCircuit className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold text-white text-base">{threat.id}</span>
                <SeverityBadge severity={threat.severity} />
                <StatusBadge status={threat.status} />
              </div>
              <h1 className="text-xl lg:text-2xl font-black text-white tracking-tight mt-1">
                AI Neural Threat Analysis & Escalation Forecast
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Target Asset: <span className="font-mono font-bold text-cyan-300">{threat.targetDevice}</span> • Source: <span className="font-mono text-slate-200">{threat.sourceIp}</span> ({threat.sourceGeo})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => {
                setSelectedIncident(threat);
                setNavigation('prevention-center');
              }}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs shadow-xl shadow-cyan-950 transition-all flex items-center space-x-2 active:scale-95"
            >
              <span>PROCEED TO PREVENTION CENTER</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Analysis Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Score & AI Prediction Summary Card */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <span>Calculated AI Risk Metrics</span>
            </h2>
            <p className="text-xs text-slate-400">Deep learning threat score & confidence</p>
          </div>

          {/* Visual Radial Risk Meter */}
          <div className="my-auto flex justify-center">
            <RiskMeter score={threat.riskScore} confidence={threat.confidenceScore} size="lg" />
          </div>

          {/* Key Metrics Readout */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800/80 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Predicted Attack</div>
              <div className="text-xs font-bold text-amber-300 truncate mt-0.5" title={threat.predictedAttack}>
                {threat.predictedAttack}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                <Clock className="w-3 h-3 text-cyan-400" /> Prediction Window
              </div>
              <div className="text-xs font-bold text-cyan-400 mt-0.5">
                {threat.predictionWindow}
              </div>
            </div>
          </div>
        </div>

        {/* Explainable AI Section: "WHY WAS THIS THREAT FLAGGED?" */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div>
                <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-cyan-400" />
                  <span>EXPLAINABLE AI: WHY WAS THIS THREAT FLAGGED?</span>
                </h2>
                <p className="text-xs text-slate-400">Feature attribution breakdown and heuristic evidence log</p>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-bold">
                XAI TRANSPARENCY
              </span>
            </div>

            <div className="space-y-3">
              {threat.flaggedReasons.map((reason, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start space-x-3 text-xs">
                  <div className="p-1 rounded-md bg-rose-950 text-rose-400 border border-rose-800/80 mt-0.5 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-200">{reason}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Neural Architecture: Transformer-XL Anomaly Core v3
            </span>
            <span className="text-emerald-400 font-bold">Explainability Index: 99.2%</span>
          </div>
        </div>
      </div>

      {/* Attack Progression Timeline */}
      <AttackProgressionTimeline 
        currentStageName={threat.currentStage}
        predictedNextStageName={threat.predictedStage}
      />
    </div>
  );
};
