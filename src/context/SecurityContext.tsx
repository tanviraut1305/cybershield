import React, { createContext, useContext, useState } from 'react';
import type { ThreatEvent, MonitoredDevice, SystemKPIs, LogEvent, GeoThreat, SecurityReport } from '../types/security';
import { INITIAL_THREATS, INITIAL_DEVICES, INITIAL_LOGS, INITIAL_KPIS, MOCK_GEO_THREATS, MOCK_REPORTS } from '../services/mockData';

export type NavigationTab = 
  | 'overview'
  | 'live-monitoring'
  | 'ai-analysis'
  | 'prevention-center'
  | 'incidents'
  | 'incident-details'
  | 'threat-intel'
  | 'devices'
  | 'analytics'
  | 'reports'
  | 'settings';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
}

interface SecurityContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  currentTab: NavigationTab;
  setNavigation: (tab: NavigationTab) => void;
  threats: ThreatEvent[];
  devices: MonitoredDevice[];
  logs: LogEvent[];
  kpis: SystemKPIs[];
  currentKPIs: SystemKPIs;
  geoThreats: GeoThreat[];
  reports: SecurityReport[];
  selectedThreat: ThreatEvent | null;
  setSelectedThreat: (threat: ThreatEvent | null) => void;
  selectedIncident: ThreatEvent | null;
  setSelectedIncident: (incident: ThreatEvent | null) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => void;
  removeToast: (id: string) => void;
  applyPrevention: (threatId: string, actionId: string) => void;
  simulateThreat: () => ThreatEvent;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterSeverity: string;
  setFilterSeverity: (sev: string) => void;
  filterAttackType: string;
  setFilterAttackType: (attack: string) => void;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Logged in for easy testing, toggleable
  const [currentTab, setCurrentTab] = useState<NavigationTab>('overview');
  const [threats, setThreats] = useState<ThreatEvent[]>(INITIAL_THREATS);
  const [devices] = useState<MonitoredDevice[]>(INITIAL_DEVICES);
  const [logs, setLogs] = useState<LogEvent[]>(INITIAL_LOGS);
  const [kpis, setKpis] = useState<SystemKPIs>(INITIAL_KPIS);
  const [geoThreats] = useState<GeoThreat[]>(MOCK_GEO_THREATS);
  const [reports] = useState<SecurityReport[]>(MOCK_REPORTS);
  const [selectedThreat, setSelectedThreat] = useState<ThreatEvent | null>(INITIAL_THREATS[0]);
  const [selectedIncident, setSelectedIncident] = useState<ThreatEvent | null>(INITIAL_THREATS[0]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [filterAttackType, setFilterAttackType] = useState<string>('All');

  const addToast = (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const timestamp = new Date().toTimeString().substring(0, 8);
    const newToast: ToastMessage = { ...toast, id, timestamp };
    setToasts(prev => [newToast, ...prev].slice(0, 5));

    // Auto dismiss after 5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = () => {
    setIsAuthenticated(true);
    addToast({
      type: 'success',
      title: 'SOC Access Granted',
      message: 'Authenticated as Security Administrator (Level 3 Clearance)'
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const setNavigation = (tab: NavigationTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyPrevention = (threatId: string, actionId: string) => {
    setThreats(prevThreats => {
      return prevThreats.map(t => {
        if (t.id !== threatId) return t;

        const updatedActions = t.recommendedActions.map(a => {
          if (a.id !== actionId) return a;
          return {
            ...a,
            applied: true,
            appliedAt: new Date().toTimeString().substring(0, 8)
          };
        });

        const targetAction = t.recommendedActions.find(a => a.id === actionId);
        const oldRisk = t.riskScore;
        const newRisk = targetAction ? targetAction.riskReduction.to : 34;

        const updatedTimeline = [
          ...t.timeline,
          {
            timestamp: new Date().toTimeString().substring(0, 8),
            title: `Preventive Action Applied: ${targetAction?.title || 'Firewall Control'}`,
            description: `Risk score reduced from ${oldRisk} to ${newRisk}. Firewall & rate limits enforced.`,
            status: 'mitigated' as const,
            actor: 'Security Admin'
          },
          {
            timestamp: new Date().toTimeString().substring(0, 8),
            title: 'Threat Status Updated to MITIGATED',
            description: 'Incident progression halted successfully before severity escalation.',
            status: 'completed' as const,
            actor: 'CyberShield Autonomous Core'
          }
        ];

        const updatedThreat: ThreatEvent = {
          ...t,
          riskScore: newRisk,
          severity: newRisk < 50 ? 'Medium' : t.severity,
          status: newRisk < 50 ? 'Mitigated' : 'Prevention Active',
          recommendedActions: updatedActions,
          timeline: updatedTimeline
        };

        if (selectedThreat?.id === threatId) {
          setSelectedThreat(updatedThreat);
        }
        if (selectedIncident?.id === threatId) {
          setSelectedIncident(updatedThreat);
        }

        return updatedThreat;
      });
    });

    // Update global KPIs
    setKpis(prev => ({
      ...prev,
      threatsPrevented: prev.threatsPrevented + 1,
      estimatedPreventedIncidents: prev.estimatedPreventedIncidents + 1,
      activeThreats: Math.max(0, prev.activeThreats - 1),
      criticalIncidents: Math.max(0, prev.criticalIncidents - 1)
    }));

    addToast({
      type: 'success',
      title: 'Preventive Action Applied',
      message: `Threat ${threatId}: Risk score reduced from 91 → 34. Threat status changed to MITIGATED.`
    });
  };

  const simulateThreat = () => {
    const randomId = `THR-${Math.floor(2100 + Math.random() * 900)}`;
    const sourceIp = `${Math.floor(Math.random() * 200 + 30)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
    const attackTypes: ThreatEvent['attackType'][] = ['Brute Force', 'DDoS', 'Zero-Day Exploit', 'SQL Injection'];
    const attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
    const targetDev = devices[Math.floor(Math.random() * devices.length)];

    const newThreat: ThreatEvent = {
      id: randomId,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      sourceIp,
      sourceGeo: 'Anomalous External Network',
      targetDevice: targetDev.name,
      targetDeviceId: targetDev.id,
      attackType,
      riskScore: 89,
      severity: 'Critical',
      status: 'Under Analysis',
      confidenceScore: 95,
      predictedAttack: `${attackType} Escalation`,
      predictionWindow: '3–8 minutes',
      currentStage: 'Initial Probing',
      predictedStage: 'System Compromise',
      flaggedReasons: [
        `Sudden velocity surge from external IP ${sourceIp}`,
        `Heuristic pattern matches active signature for ${attackType}`,
        `Device ${targetDev.name} reported 280% burst in TCP handshake failures`
      ],
      recommendedActions: [
        {
          id: `act-${Date.now()}`,
          title: `Block Source IP ${sourceIp}`,
          description: `Add immediate block rule to perimeter firewall for IP ${sourceIp}.`,
          expectedImpact: 'Halts payload delivery and breaks active connection attempts.',
          riskReduction: { from: 89, to: 28 },
          applied: false,
          automatedAvailable: true
        }
      ],
      timeline: [
        {
          timestamp: new Date().toTimeString().substring(0, 8),
          title: 'Suspicious Anomaly Detected',
          description: 'AI real-time stream inspector flagged suspicious request frequency.',
          status: 'completed'
        }
      ]
    };

    setThreats(prev => [newThreat, ...prev]);
    setSelectedThreat(newThreat);

    // Update log
    const newLog: LogEvent = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().substring(0, 12),
      source: sourceIp,
      destination: targetDev.ipAddress,
      eventType: `SIMULATED_${attackType.toUpperCase().replace(/\s+/g, '_')}`,
      severity: 'Critical',
      riskScore: 89,
      status: 'FLAGGED',
      rawPayload: `SIMULATED EVENT: High velocity anomaly detected from ${sourceIp}`
    };

    setLogs(prev => [newLog, ...prev]);

    setKpis(prev => ({
      ...prev,
      activeThreats: prev.activeThreats + 1,
      criticalIncidents: prev.criticalIncidents + 1
    }));

    addToast({
      type: 'warning',
      title: '⚡ SIMULATED THREAT DETECTED',
      message: `New critical ${attackType} threat (${randomId}) detected targeting ${targetDev.name}.`
    });

    return newThreat;
  };

  return (
    <SecurityContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      currentTab,
      setNavigation,
      threats,
      devices,
      logs,
      kpis: [kpis],
      currentKPIs: kpis,
      geoThreats,
      reports,
      selectedThreat,
      setSelectedThreat,
      selectedIncident,
      setSelectedIncident,
      toasts,
      addToast,
      removeToast,
      applyPrevention,
      simulateThreat,
      searchQuery,
      setSearchQuery,
      filterSeverity,
      setFilterSeverity,
      filterAttackType,
      setFilterAttackType
    }}>
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
};
