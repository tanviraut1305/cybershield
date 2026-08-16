import React, { useState } from 'react';
import { FileText, Download, Plus } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';

export const ReportsView: React.FC = () => {
  const { reports, addToast } = useSecurity();
  const [showModal, setShowModal] = useState(false);
  const [reportTitle, setReportTitle] = useState('Predictive Prevention SOC Executive Summary');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(false);
    addToast({
      type: 'success',
      title: 'Security Report Generated',
      message: `Report "${reportTitle}" generated successfully (PDF / CSV format).`
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>SOC Executive Security & Audit Reports</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated compliance reports, NIST CSF benchmarks, and predictive prevention summaries
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-950 flex items-center space-x-2 transition-transform active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>[ Generate New Report ]</span>
        </button>
      </div>

      {/* Reports Table */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                <th className="py-3 px-3">Report ID</th>
                <th className="py-3 px-3">Title & Scope</th>
                <th className="py-3 px-3">Generated Date</th>
                <th className="py-3 px-3">Threats Detected</th>
                <th className="py-3 px-3">Threats Prevented</th>
                <th className="py-3 px-3">Critical Incidents</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {reports.map((r) => (
                <tr key={r.id} className="hover:bg-slate-950/80 transition-colors">
                  <td className="py-3.5 px-3 text-cyan-400 font-bold">{r.id}</td>
                  <td className="py-3.5 px-3">
                    <span className="font-bold text-white block">{r.title}</span>
                    <span className="text-[10px] text-slate-500">{r.author} • {r.fileSize}</span>
                  </td>
                  <td className="py-3.5 px-3 text-slate-300">{r.date}</td>
                  <td className="py-3.5 px-3 text-amber-400 font-bold">{r.threatsDetected}</td>
                  <td className="py-3.5 px-3 text-emerald-400 font-bold">{r.threatsPrevented}</td>
                  <td className="py-3.5 px-3 text-rose-400 font-bold">{r.criticalIncidents}</td>
                  <td className="py-3.5 px-3">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      onClick={() => addToast({ type: 'info', title: 'Exporting Report', message: `Downloading ${r.id} (${r.fileSize})...` })}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 transition-colors text-xs font-mono font-bold flex items-center space-x-1 ml-auto"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Report Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-extrabold text-white">Generate SOC Security Report</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-slate-300 mb-1">Report Title</label>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2 outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Select Timeframe</label>
                <select className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2 outline-none focus:border-cyan-500">
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days (Monthly Audit)</option>
                  <option>Custom Hackathon Evaluation Range</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-extrabold shadow-lg shadow-cyan-950"
                >
                  Generate PDF & CSV
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
