import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  BrainCircuit, 
  ShieldCheck, 
  AlertTriangle, 
  Server, 
  Globe, 
  BarChart3, 
  FileText, 
  Settings 
} from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';
import type { NavigationTab } from '../../context/SecurityContext';

interface SidebarItemProps {
  id: NavigationTab;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  highlight?: boolean;
}

export const Sidebar: React.FC = () => {
  const { currentTab, setNavigation, currentKPIs, threats } = useSecurity();

  const activeThreatsCount = threats.filter(t => t.status !== 'Mitigated' && t.status !== 'Contained').length;

  const navItems: SidebarItemProps[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'live-monitoring', label: 'Live Monitoring', icon: Activity, badge: 'LIVE' },
    { id: 'ai-analysis', label: 'AI Threat Analysis', icon: BrainCircuit, badge: 'AI' },
    { 
      id: 'prevention-center', 
      label: 'Prevention Center', 
      icon: ShieldCheck, 
      badge: activeThreatsCount > 0 ? activeThreatsCount : undefined, 
      highlight: true 
    },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle, badge: currentKPIs.criticalIncidents },
    { id: 'devices', label: 'Devices Monitored', icon: Server },
    { id: 'threat-intel', label: 'Threat Intelligence', icon: Globe },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Security Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-950/80 border-r border-slate-800/80 flex flex-col justify-between hidden md:flex shrink-0 min-h-[calc(100vh-61px)]">
      <div className="p-3 space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
          SOC Navigation & Ops
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setNavigation(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group ${
                isActive
                  ? item.highlight
                    ? 'bg-gradient-to-r from-cyan-600/30 to-indigo-600/30 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-950/40'
                    : 'bg-slate-900 text-white border border-slate-700/80 shadow-md'
                  : item.highlight
                  ? 'text-cyan-400 hover:bg-cyan-950/30 hover:text-cyan-300'
                  : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive 
                      ? 'text-cyan-400' 
                      : item.highlight 
                      ? 'text-cyan-400' 
                      : 'text-slate-400 group-hover:text-slate-200'
                  }`} 
                />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold shadow-sm ${
                  item.badge === 'LIVE'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80 animate-pulse'
                    : item.badge === 'AI'
                    ? 'bg-indigo-950 text-indigo-300 border border-indigo-800/80'
                    : 'bg-rose-950 text-rose-400 border border-rose-800/80'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Prevention Highlight Footer Banner */}
      <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 border border-indigo-900/40 text-xs">
        <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Predictive Engine</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-snug">
          Real-time threat escalation model active with 96% accuracy confidence.
        </p>
        <button
          onClick={() => setNavigation('prevention-center')}
          className="mt-2.5 w-full bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-[11px] font-bold py-1.5 px-2 rounded-lg transition-colors text-center block"
        >
          View Prevention Hub
        </button>
      </div>
    </aside>
  );
};
