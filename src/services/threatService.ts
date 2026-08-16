/**
 * ThreatService Interface Layer
 * Prepared for clean integration with Spring Boot REST API & ML Prediction Microservices.
 */

import type { ThreatEvent, MonitoredDevice, LogEvent, SystemKPIs } from '../types/security';
import { INITIAL_THREATS, INITIAL_DEVICES, INITIAL_LOGS, INITIAL_KPIS } from './mockData';

export class ThreatService {
  private threats: ThreatEvent[] = [...INITIAL_THREATS];
  private devices: MonitoredDevice[] = [...INITIAL_DEVICES];
  private logs: LogEvent[] = [...INITIAL_LOGS];
  private kpis: SystemKPIs = { ...INITIAL_KPIS };

  public async getActiveThreats(): Promise<ThreatEvent[]> {
    return this.threats;
  }

  public async getThreatById(id: string): Promise<ThreatEvent | undefined> {
    return this.threats.find(t => t.id === id);
  }

  public async getMonitoredDevices(): Promise<MonitoredDevice[]> {
    return this.devices;
  }

  public async getRecentLogs(): Promise<LogEvent[]> {
    return this.logs;
  }

  public async getSystemKPIs(): Promise<SystemKPIs> {
    return this.kpis;
  }

  /**
   * Endpoint for applying preventive controls (Mock API call)
   * Target Backend Endpoint: POST /api/v1/prevention/apply
   */
  public async applyPreventionAction(threatId: string, actionId: string): Promise<{ success: boolean; newRiskScore: number; status: string }> {
    const threat = this.threats.find(t => t.id === threatId);
    if (!threat) throw new Error(`Threat ID ${threatId} not found`);

    const action = threat.recommendedActions.find(a => a.id === actionId);
    if (!action) throw new Error(`Action ID ${actionId} not found`);

    // Mutate state to represent successful prevention
    action.applied = true;
    action.appliedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const oldScore = threat.riskScore;
    threat.riskScore = action.riskReduction.to;
    threat.status = threat.riskScore < 50 ? 'Mitigated' : 'Prevention Active';

    if (threat.severity === 'Critical' && threat.riskScore < 50) {
      threat.severity = 'Medium';
    }

    // Add mitigation event to timeline
    threat.timeline.push({
      timestamp: new Date().toTimeString().substring(0, 8),
      title: `Preventive Action Applied: ${action.title}`,
      description: `Risk score reduced from ${oldScore} to ${threat.riskScore}. Firewall block & throtlling active.`,
      status: 'mitigated',
      actor: 'SOC Security Administrator'
    });

    threat.timeline.push({
      timestamp: new Date().toTimeString().substring(0, 8),
      title: 'Threat Successfully Contained',
      description: 'System baseline restored to normal operational parameters.',
      status: 'completed',
      actor: 'CyberShield Automated Prevention Core'
    });

    // Update global KPIs
    this.kpis.threatsPrevented += 1;
    this.kpis.estimatedPreventedIncidents += 1;

    return {
      success: true,
      newRiskScore: threat.riskScore,
      status: threat.status,
    };
  }

  /**
   * Simulate a live incoming threat (Mock ML Alert Webhook)
   * Target Backend Endpoint: POST /api/v1/simulation/trigger
   */
  public simulateIncomingThreat(): ThreatEvent {
    const randomId = `THR-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    
    const sampleIps = ['198.51.100.99', '185.190.140.5', '91.240.118.12', '103.224.182.210'];
    const sampleTypes = ['Brute Force', 'DDoS', 'Zero-Day Exploit', 'SQL Injection'] as const;
    const sampleDevices = this.devices;

    const sourceIp = sampleIps[Math.floor(Math.random() * sampleIps.length)];
    const attackType = sampleTypes[Math.floor(Math.random() * sampleTypes.length)];
    const targetDev = sampleDevices[Math.floor(Math.random() * sampleDevices.length)];

    const newThreat: ThreatEvent = {
      id: randomId,
      timestamp: nowStr,
      sourceIp,
      sourceGeo: 'Unknown Subnet (High Risk)',
      targetDevice: targetDev.name,
      targetDeviceId: targetDev.id,
      attackType,
      riskScore: 88,
      severity: 'Critical',
      status: 'Under Analysis',
      confidenceScore: 94,
      predictedAttack: `${attackType} Escalation & Remote Execution`,
      predictionWindow: '2–7 minutes',
      currentStage: 'Payload Delivery Attempt',
      predictedStage: 'Remote Code Execution',
      flaggedReasons: [
        `High velocity request volume from IP ${sourceIp}`,
        `Heuristic pattern matches active signature for ${attackType}`,
        `Device ${targetDev.name} reported 300% surge in CPU/network load`
      ],
      recommendedActions: [
        {
          id: `act-sim-${Date.now()}`,
          title: `Block IP ${sourceIp} & Quarantine Endpoint`,
          description: `Isolate target endpoint ${targetDev.name} and block IP on edge router.`,
          expectedImpact: 'Stops malicious traffic before privilege escalation.',
          riskReduction: { from: 88, to: 25 },
          applied: false,
          automatedAvailable: true
        }
      ],
      timeline: [
        {
          timestamp: new Date().toTimeString().substring(0, 8),
          title: 'Threat Anomaly Detected',
          description: `AI neural engine flagged suspicious ${attackType} traffic pattern.`,
          status: 'completed'
        }
      ]
    };

    this.threats.unshift(newThreat);
    this.kpis.activeThreats += 1;

    // Add log
    this.logs.unshift({
      id: `log-sim-${Date.now()}`,
      timestamp: new Date().toTimeString().substring(0, 12),
      source: sourceIp,
      destination: targetDev.ipAddress,
      eventType: `SIMULATED_${attackType.toUpperCase().replace(/\s+/g, '_')}`,
      severity: 'Critical',
      riskScore: 88,
      status: 'FLAGGED',
      rawPayload: `ALERT: AI Model flagged threat ${randomId} against ${targetDev.name}`
    });

    return newThreat;
  }
}

export const threatService = new ThreatService();
