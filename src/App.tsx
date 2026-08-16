import React from 'react';
import { SecurityProvider, useSecurity } from './context/SecurityContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { ToastContainer } from './components/common/Toast';

import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { LiveMonitoringView } from './views/LiveMonitoringView';
import { AIThreatAnalysisView } from './views/AIThreatAnalysisView';
import { PreventionCenterView } from './views/PreventionCenterView';
import { IncidentDetailsView } from './views/IncidentDetailsView';
import { ThreatIntelView } from './views/ThreatIntelView';
import { AnalyticsView } from './views/AnalyticsView';
import { ReportsView } from './views/ReportsView';
import { SettingsView } from './views/SettingsView';

const MainLayout: React.FC = () => {
  const { isAuthenticated, currentTab } = useSecurity();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const renderView = () => {
    switch (currentTab) {
      case 'overview':
        return <DashboardView />;
      case 'live-monitoring':
        return <LiveMonitoringView />;
      case 'ai-analysis':
        return <AIThreatAnalysisView />;
      case 'prevention-center':
        return <PreventionCenterView />;
      case 'incidents':
      case 'incident-details':
        return <IncidentDetailsView />;
      case 'threat-intel':
        return <ThreatIntelView />;
      case 'devices':
        return <DashboardView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* Background SOC Ambient Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 pointer-events-none" />

      {/* Top SOC Navigation Bar */}
      <Header />

      {/* Main Body with Sidebar & View Area */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        <Sidebar />

        <main className="flex-1 p-4 lg:p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderView()}
        </main>
      </div>

      {/* Toast Notification Container */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <SecurityProvider>
      <MainLayout />
    </SecurityProvider>
  );
}

export default App;
