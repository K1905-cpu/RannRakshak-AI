import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AICompanion } from './components/companion/AICompanion';
import { HackathonDemoModal } from './components/agents/HackathonDemoModal';

// Pages
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Forecast } from './pages/Forecast';
import { Planner } from './pages/Planner';
import { EcoZones } from './pages/EcoZones';
import { Communities } from './pages/Communities';
import { Impact } from './pages/Impact';
import { AgentsView } from './pages/AgentsView';
import { Profile } from './pages/Profile';

const AppContent: React.FC = () => {
  const { toasts, fontSize, highContrast } = useApp();

  let fontClass = 'text-base';
  if (fontSize === 'large') fontClass = 'text-lg';
  if (fontSize === 'xl') fontClass = 'text-xl';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${fontClass} ${highContrast ? 'contrast-125 brightness-110' : ''}`}>
      
      <Navbar />

      <main className="flex-1 pb-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/ecozones" element={<EcoZones />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/agents" element={<AgentsView />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating AI Companion */}
      <AICompanion />

      {/* Hackathon Demo Modal */}
      <HackathonDemoModal />

      {/* Toast Notification Container */}
      <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`p-4 rounded-2xl border shadow-2xl pointer-events-auto backdrop-blur-md transition-all animate-in fade-in slide-in-from-right-5 ${
              toast.type === 'success'
                ? 'bg-slate-900/95 border-cyan-500/40 text-cyan-200'
                : toast.type === 'warning'
                ? 'bg-slate-900/95 border-amber-500/40 text-amber-200'
                : 'bg-slate-900/95 border-slate-700 text-slate-200'
            }`}
          >
            <h5 className="font-bold text-xs text-white">{toast.title}</h5>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <AppProvider>
            <AppContent />
          </AppProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}
