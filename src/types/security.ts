export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type ThreatStatus = 
  | 'Under Analysis'
  | 'Action Required'
  | 'Prevention Active'
  | 'Mitigated'
  | 'Contained'
  | 'Investigating';

export type AttackType = 
  | 'Brute Force'
  | 'DDoS'
  | 'Malware'
  | 'Port Scanning'
  | 'Credential Attack'
  | 'Data Exfiltration'
  | 'SQL Injection'
  | 'Zero-Day Exploit';

export interface ThreatEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  sourceGeo?: string;
  targetDevice: string;
  targetDeviceId: string;
  attackType: AttackType;
  riskScore: number; // 0-100
  severity: SeverityLevel;
  status: ThreatStatus;
  confidenceScore: number; // e.g. 96%
  predictedAttack: string;
  predictionWindow: string; // e.g. "5–10 minutes"
  currentStage: string;
  predictedStage: string;
  flaggedReasons: string[];
  recommendedActions: PreventionAction[];
  timeline: TimelineStep[];
}

export interface PreventionAction {
  id: string;
  title: string;
  description: string;
  expectedImpact: string;
  riskReduction: {
    from: number;
    to: number;
  };
  applied: boolean;
  appliedAt?: string;
  automatedAvailable: boolean;
}

export interface TimelineStep {
  timestamp: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'predicted' | 'mitigated';
  actor?: string;
}

export interface MonitoredDevice {
  id: string;
  name: string;
  type: 'Web Server' | 'Database Server' | 'Employee Laptop' | 'IoT Gateway' | 'Firewall' | 'API Server';
  ipAddress: string;
  status: 'Online' | 'Offline' | 'Warning' | 'Compromised';
  riskLevel: SeverityLevel;
  lastActivity: string;
  activeThreatCount: number;
  cpuUsage: number;
  memoryUsage: number;
}

export interface SystemKPIs {
  activeThreats: number;
  activeThreatsChange: number; // percentage
  criticalIncidents: number;
  criticalIncidentsChange: number;
  devicesMonitored: number;
  monitoredUptime: number; // e.g. 99.8
  threatsPrevented: number;
  threatsPreventedChange: number;
  preventionSuccessRate: number; // e.g. 87.4
  estimatedPreventedIncidents: number;
}

export interface LogEvent {
  id: string;
  timestamp: string;
  source: string;
  destination: string;
  eventType: string;
  severity: SeverityLevel;
  riskScore: number;
  status: string;
  rawPayload?: string;
}

export interface GeoThreat {
  id: string;
  sourceCountry: string;
  sourceCoords: [number, number]; // [lat, lng]
  targetLocation: string;
  targetCoords: [number, number];
  attackType: AttackType;
  severity: SeverityLevel;
  ip: string;
  timestamp: string;
}

export interface SecurityReport {
  id: string;
  title: string;
  date: string;
  threatsDetected: number;
  threatsPrevented: number;
  criticalIncidents: number;
  status: 'Ready' | 'Generating' | 'Archived';
  fileSize: string;
  author: string;
}
