import React, { useState } from 'react';
import { Settings, Sliders, Server } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';

export const SettingsView: React.FC = () => {
  const { addToast } = useSecurity();
  const [sensitivity, setSensitivity] = useState(85);
  const [autoPrevention, setAutoPrevention] = useState(true);
  const [apiEndpoint, setApiEndpoint] = useState('http://localhost:8080/api/v1/prevention');
  const [mlEndpoint, setMlEndpoint] = useState('http://localhost:5000/predict');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'SOC Configuration Saved',
      message: 'Updated AI sensitivity threshold, auto-prevention rules, and Spring Boot REST API endpoints.'
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Title Banner */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <span>SOC & AI Engine Configuration</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure risk thresholds, automated prevention rules, and Spring Boot / ML Microservice backend endpoints
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Detection Sensitivity & Thresholds */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>AI Neural Risk Sensitivity & Alert Thresholds</span>
            </h2>
          </div>

          <div className="space-y-4 max-w-xl text-xs font-mono">
            <div>
              <div className="flex justify-between text-slate-300 font-bold mb-1">
                <span>Anomaly Detection Sensitivity</span>
                <span className="text-cyan-400">{sensitivity}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="99"
                value={sensitivity}
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <p className="text-[10px] text-slate-500 mt-1">Higher sensitivity increases threat flag velocity for early behavioral anomalies.</p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Automated High-Risk Prevention Rules</span>
                <span className="text-[10px] text-slate-400">Automatically execute Firewall block when Risk Score &gt; 90 and AI Confidence &gt; 95%</span>
              </div>
              <button
                type="button"
                onClick={() => setAutoPrevention(!autoPrevention)}
                className={`w-12 h-6 rounded-full transition-colors relative ${autoPrevention ? 'bg-cyan-500' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-slate-950 absolute top-1 transition-transform ${autoPrevention ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Backend REST API & ML Connection Setup */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              <span>Future Spring Boot & ML Service Integration Endpoints</span>
            </h2>
            <p className="text-xs text-slate-400">Prepared architecture endpoints for Spring Boot REST API & Python ML model connection</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div>
              <label className="block text-slate-300 mb-1">Spring Boot Prevention API</label>
              <input
                type="text"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-cyan-300 rounded-xl px-3 py-2 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-1">Python ML Threat Prediction Service</label>
              <input
                type="text"
                value={mlEndpoint}
                onChange={(e) => setMlEndpoint(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-indigo-300 rounded-xl px-3 py-2 outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs shadow-xl shadow-cyan-950 transition-all active:scale-95"
          >
            Save SOC Configuration Settings
          </button>
        </div>
      </form>
    </div>
  );
};
