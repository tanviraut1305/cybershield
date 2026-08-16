import type { ThreatEvent, MonitoredDevice, SystemKPIs, LogEvent, GeoThreat, SecurityReport } from '../types/security';

export const INITIAL_KPIS: SystemKPIs = {
  activeThreats: 14,
  activeThreatsChange: 12.5,
  criticalIncidents: 3,
  criticalIncidentsChange: -25.0,
  devicesMonitored: 1428,
  monitoredUptime: 99.8,
  threatsPrevented: 126,
  threatsPreventedChange: 18.4,
  preventionSuccessRate: 87.4,
  estimatedPreventedIncidents: 126,
};

export const INITIAL_DEVICES: MonitoredDevice[] = [
  {
    id: 'dev-01',
    name: 'Primary Web Server',
    type: 'Web Server',
    ipAddress: '192.168.10.45',
    status: 'Online',
    riskLevel: 'Critical',
    lastActivity: 'Just now',
    activeThreatCount: 2,
    cpuUsage: 78,
    memoryUsage: 64,
  },
  {
    id: 'dev-02',
    name: 'Core Database Cluster',
    type: 'Database Server',
    ipAddress: '192.168.10.100',
    status: 'Online',
    riskLevel: 'Low',
    lastActivity: '2 mins ago',
    activeThreatCount: 0,
    cpuUsage: 42,
    memoryUsage: 81,
  },
  {
    id: 'dev-03',
    name: 'Exec Workstation-04',
    type: 'Employee Laptop',
    ipAddress: '10.0.4.112',
    status: 'Warning',
    riskLevel: 'High',
    lastActivity: '1 min ago',
    activeThreatCount: 1,
    cpuUsage: 91,
    memoryUsage: 70,
  },
  {
    id: 'dev-04',
    name: 'Edge IoT Gateway',
    type: 'IoT Gateway',
    ipAddress: '172.16.2.15',
    status: 'Online',
    riskLevel: 'Medium',
    lastActivity: 'Just now',
    activeThreatCount: 1,
    cpuUsage: 55,
    memoryUsage: 38,
  },
  {
    id: 'dev-05',
    name: 'Perimeter Firewall-A',
    type: 'Firewall',
    ipAddress: '192.168.1.1',
    status: 'Online',
    riskLevel: 'Low',
    lastActivity: 'Just now',
    activeThreatCount: 0,
    cpuUsage: 23,
    memoryUsage: 45,
  },
  {
    id: 'dev-06',
    name: 'Public API Gateway',
    type: 'API Server',
    ipAddress: '192.168.10.20',
    status: 'Online',
    riskLevel: 'High',
    lastActivity: 'Just now',
    activeThreatCount: 2,
    cpuUsage: 84,
    memoryUsage: 76,
  },
];

export const INITIAL_THREATS: ThreatEvent[] = [
  {
    id: 'THR-2048',
    timestamp: '2026-08-16 09:41:02',
    sourceIp: '185.220.101.21',
    sourceGeo: 'Frankfurt, DE (Tor Exit Node)',
    targetDevice: 'Primary Web Server',
    targetDeviceId: 'dev-01',
    attackType: 'Brute Force',
    riskScore: 91,
    severity: 'Critical',
    status: 'Under Analysis',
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
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Temporarily Block Source IP',
        description: 'Instantly insert block rule on Perimeter Firewall for IP 185.220.101.21 for 24 hours.',
        expectedImpact: 'Stops automated attack traffic immediately without affecting legitimate users.',
        riskReduction: { from: 91, to: 34 },
        applied: false,
        automatedAvailable: true,
      },
      {
        id: 'act-2',
        title: 'Enable Strict Rate Limiting',
        description: 'Throttle authentication requests to 5 requests per minute per IP address.',
        expectedImpact: 'Prevents high-velocity dictionary attacks across all public gateways.',
        riskReduction: { from: 91, to: 48 },
        applied: false,
        automatedAvailable: true,
      },
      {
        id: 'act-3',
        title: 'Force Step-Up MFA Verification',
        description: 'Require hardware key or TOTP MFA for all admin accounts currently logging in.',
        expectedImpact: 'Renders compromised credentials useless without second-factor access.',
        riskReduction: { from: 91, to: 40 },
        applied: false,
        automatedAvailable: true,
      },
      {
        id: 'act-4',
        title: 'Lock Targeted Admin Account Temporarily',
        description: 'Temporarily lock account "sys_backup" for 15 minutes to break brute-force chain.',
        expectedImpact: 'Protects critical service credential from brute force lockouts.',
        riskReduction: { from: 91, to: 20 },
        applied: false,
        automatedAvailable: false,
      },
      {
        id: 'act-5',
        title: 'Elevate SOC Monitoring Level',
        description: 'Set telemetry sample rate to 100% full debug logging on Web Server & Gateway.',
        expectedImpact: 'Gathers complete forensic packet captures for forensic analysis.',
        riskReduction: { from: 91, to: 15 },
        applied: false,
        automatedAvailable: true,
      }
    ],
    timeline: [
      {
        timestamp: '09:41:02',
        title: 'Suspicious login activity initiated',
        description: 'Initial burst of 12 authentication failures recorded from 185.220.101.21',
        status: 'completed'
      },
      {
        timestamp: '09:41:17',
        title: 'Abnormal request pattern flagged',
        description: 'Heuristic engine detected automated script velocity exceeding 30 req/min',
        status: 'completed'
      },
      {
        timestamp: '09:41:25',
        title: 'AI Predictive Analysis initiated',
        description: 'CyberShield neural risk engine calculated initial threat score of 91/100',
        status: 'current'
      },
      {
        timestamp: '09:41:31',
        title: 'Predicted Attack Escalation',
        description: 'High risk of credential breach within 5–10 minutes if unmitigated',
        status: 'predicted'
      },
      {
        timestamp: '09:41:40',
        title: 'Preventive Action Recommended',
        description: 'Automated policy engine generated 5 targeted mitigation controls',
        status: 'predicted'
      }
    ]
  },
  {
    id: 'THR-2049',
    timestamp: '2026-08-16 09:35:14',
    sourceIp: '103.14.26.180',
    sourceGeo: 'Singapore (ASN 45892)',
    targetDevice: 'Public API Gateway',
    targetDeviceId: 'dev-06',
    attackType: 'DDoS',
    riskScore: 84,
    severity: 'High',
    status: 'Action Required',
    confidenceScore: 92,
    predictedAttack: 'API Gateway Resource Exhaustion',
    predictionWindow: '3–5 minutes',
    currentStage: 'Traffic Amplification',
    predictedStage: 'Service Denial',
    flaggedReasons: [
      'SYN flood volume spiking to 1.2 Gbps on port 443',
      'Distributed Botnet signatures matching Mirai variant',
      'API gateway response latency increased from 42ms to 680ms'
    ],
    recommendedActions: [
      {
        id: 'act-201',
        title: 'Activate Cloudflare DDoS Shielding',
        description: 'Reroute incoming API traffic through Anycast scrubbing center.',
        expectedImpact: 'Filters volumetric traffic spikes before reaching edge gateway.',
        riskReduction: { from: 84, to: 22 },
        applied: false,
        automatedAvailable: true,
      }
    ],
    timeline: [
      {
        timestamp: '09:35:14',
        title: 'Volumetric anomaly detected',
        description: 'Inbound packet rate surged by 350%',
        status: 'completed'
      }
    ]
  },
  {
    id: 'THR-2050',
    timestamp: '2026-08-16 09:20:00',
    sourceIp: '45.154.255.88',
    sourceGeo: 'Bucharest, RO',
    targetDevice: 'Exec Workstation-04',
    targetDeviceId: 'dev-03',
    attackType: 'Malware',
    riskScore: 78,
    severity: 'High',
    status: 'Action Required',
    confidenceScore: 89,
    predictedAttack: 'Ransomware Staging & Exfiltration',
    predictionWindow: '10–15 minutes',
    currentStage: 'Dropper Download',
    predictedStage: 'Local System Encryption',
    flaggedReasons: [
      'Unsigned binary executable downloaded via suspicious phishing link',
      'Attempted PowerShell script execution bypassing ExecutionPolicy',
      'Outbound C2 heartbeat detected to 45.154.255.88'
    ],
    recommendedActions: [
      {
        id: 'act-301',
        title: 'Isolate Host from Network',
        description: 'Disconnect workstation network interface to prevent lateral spread.',
        expectedImpact: 'Contains infection strictly to isolated host device.',
        riskReduction: { from: 78, to: 15 },
        applied: false,
        automatedAvailable: true,
      }
    ],
    timeline: [
      {
        timestamp: '09:20:00',
        title: 'Malicious payload detected',
        description: 'EDR agent flagged suspicious process execution in AppData folder',
        status: 'completed'
      }
    ]
  },
  {
    id: 'THR-2051',
    timestamp: '2026-08-16 08:52:10',
    sourceIp: '198.51.100.44',
    sourceGeo: 'Dallas, US',
    targetDevice: 'Edge IoT Gateway',
    targetDeviceId: 'dev-04',
    attackType: 'Port Scanning',
    riskScore: 45,
    severity: 'Medium',
    status: 'Under Analysis',
    confidenceScore: 82,
    predictedAttack: 'Service Exploitation',
    predictionWindow: '15–30 minutes',
    currentStage: 'Reconnaissance',
    predictedStage: 'Vulnerability Probing',
    flaggedReasons: [
      'Sequential port scan across 1,024 TCP ports in 10 seconds',
      'Probing for unpatched SSH dropbear version'
    ],
    recommendedActions: [
      {
        id: 'act-401',
        title: 'Block Source Subnet',
        description: 'Block 198.51.100.0/24 on external router access lists.',
        expectedImpact: 'Terminates active port scan and subsequent probe steps.',
        riskReduction: { from: 45, to: 10 },
        applied: false,
        automatedAvailable: true,
      }
    ],
    timeline: []
  },
  {
    id: 'THR-2052',
    timestamp: '2026-08-16 08:15:33',
    sourceIp: '192.168.10.45',
    sourceGeo: 'Internal Network',
    targetDevice: 'Core Database Cluster',
    targetDeviceId: 'dev-02',
    attackType: 'Data Exfiltration',
    riskScore: 68,
    severity: 'Medium',
    status: 'Action Required',
    confidenceScore: 88,
    predictedAttack: 'Unauthorized Database Dump',
    predictionWindow: '10–20 minutes',
    currentStage: 'Large Query Execution',
    predictedStage: 'Bulk Data Extraction',
    flaggedReasons: [
      'SELECT * query executed on customer credit card table by non-DBA account',
      'Outbound transfer volume exceeded 500 MB in 60 seconds'
    ],
    recommendedActions: [
      {
        id: 'act-501',
        title: 'Revoke Database Session',
        description: 'Kill active query process and revoke user SELECT permissions immediately.',
        expectedImpact: 'Halts data readout and secures database tables.',
        riskReduction: { from: 68, to: 12 },
        applied: false,
        automatedAvailable: true,
      }
    ],
    timeline: []
  }
];

export const INITIAL_LOGS: LogEvent[] = [
  {
    id: 'log-101',
    timestamp: '09:41:02.891',
    source: '185.220.101.21',
    destination: '192.168.10.45:443',
    eventType: 'AUTH_FAILURE_BURST',
    severity: 'Critical',
    riskScore: 91,
    status: 'FLAGGED',
    rawPayload: 'POST /api/v1/auth/login HTTP/1.1 User-Agent: Mozilla/5.0 (Hydra-v9.2) - 401 Unauthorized [User: admin]'
  },
  {
    id: 'log-102',
    timestamp: '09:40:55.120',
    source: '103.14.26.180',
    destination: '192.168.10.20:80',
    eventType: 'TCP_SYN_FLOOD',
    severity: 'High',
    riskScore: 84,
    status: 'ALERT',
    rawPayload: 'SYN Packet rate > 50,000 pps from source 103.14.26.180 to API-GW'
  },
  {
    id: 'log-103',
    timestamp: '09:39:12.450',
    source: '10.0.4.112',
    destination: '45.154.255.88:8443',
    eventType: 'C2_HEARTBEAT_DETECTED',
    severity: 'High',
    riskScore: 78,
    status: 'ANALYZING',
    rawPayload: 'Outbound TLS connection with untrusted self-signed certificate on host Exec-WS04'
  },
  {
    id: 'log-104',
    timestamp: '09:38:00.012',
    source: '192.168.1.1',
    destination: '192.168.10.100',
    eventType: 'FW_ALLOW_RULE_22',
    severity: 'Low',
    riskScore: 12,
    status: 'NORMAL',
    rawPayload: 'ALLOW TCP 192.168.1.1:5432 -> 192.168.10.100:5432 (Internal Sync)'
  },
  {
    id: 'log-105',
    timestamp: '09:35:44.770',
    source: '198.51.100.44',
    destination: '172.16.2.15:22',
    eventType: 'PORT_SCAN_TCP',
    severity: 'Medium',
    riskScore: 45,
    status: 'MONITORING',
    rawPayload: 'PROBE TCP SYN scan detected across range 20-1024'
  }
];

export const MOCK_GEO_THREATS: GeoThreat[] = [
  {
    id: 'geo-1',
    sourceCountry: 'Germany (Tor Node)',
    sourceCoords: [50.1109, 8.6821], // Frankfurt
    targetLocation: 'Web Server (New York)',
    targetCoords: [40.7128, -74.0060],
    attackType: 'Brute Force',
    severity: 'Critical',
    ip: '185.220.101.21',
    timestamp: '09:41:02'
  },
  {
    id: 'geo-2',
    sourceCountry: 'Singapore',
    sourceCoords: [1.3521, 103.8198],
    targetLocation: 'API Gateway (Virginia)',
    targetCoords: [38.9072, -77.0369],
    attackType: 'DDoS',
    severity: 'High',
    ip: '103.14.26.180',
    timestamp: '09:35:14'
  },
  {
    id: 'geo-3',
    sourceCountry: 'Romania',
    sourceCoords: [44.4323, 26.1063],
    targetLocation: 'Corporate HQ (London)',
    targetCoords: [51.5074, -0.1278],
    attackType: 'Malware',
    severity: 'High',
    ip: '45.154.255.88',
    timestamp: '09:20:00'
  },
  {
    id: 'geo-4',
    sourceCountry: 'China',
    sourceCoords: [31.2304, 121.4737], // Shanghai
    targetLocation: 'Database Cluster (Silicon Valley)',
    targetCoords: [37.3875, -122.0575],
    attackType: 'Credential Attack',
    severity: 'High',
    ip: '222.186.30.112',
    timestamp: '09:12:40'
  },
  {
    id: 'geo-5',
    sourceCountry: 'Brazil',
    sourceCoords: [-23.5505, -46.6333], // Sao Paulo
    targetLocation: 'Cloud Storage (Frankfurt)',
    targetCoords: [50.1109, 8.6821],
    attackType: 'Port Scanning',
    severity: 'Medium',
    ip: '177.12.89.50',
    timestamp: '08:58:12'
  }
];

export const MOCK_REPORTS: SecurityReport[] = [
  {
    id: 'REP-2026-08A',
    title: 'Predictive Threat Prevention Executive Summary',
    date: '2026-08-16',
    threatsDetected: 142,
    threatsPrevented: 126,
    criticalIncidents: 3,
    status: 'Ready',
    fileSize: '4.2 MB',
    author: 'CyberShield Autonomous AI Engine'
  },
  {
    id: 'REP-2026-07B',
    title: 'Monthly SOC Incident Forensics & Ransomware Containment Audit',
    date: '2026-08-01',
    threatsDetected: 520,
    threatsPrevented: 489,
    criticalIncidents: 8,
    status: 'Ready',
    fileSize: '8.7 MB',
    author: 'Chief Information Security Officer'
  },
  {
    id: 'REP-2026-07A',
    title: 'ISO 27001 & NIST CSF Compliance & Prevention Verification Report',
    date: '2026-07-15',
    threatsDetected: 310,
    threatsPrevented: 298,
    criticalIncidents: 2,
    status: 'Ready',
    fileSize: '12.1 MB',
    author: 'Compliance & Audit Automation'
  }
];
