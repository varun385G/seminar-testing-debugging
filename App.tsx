import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './components/Overview';
import { UnitTesting } from './components/UnitTesting';
import { Debugging } from './components/Debugging';
import { Summary } from './components/Summary';
import { AIAssistant } from './components/AIAssistant';
import { SectionId } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  const renderContent = () => {
    if (activeSection === 'overview') return <Overview />;
    if (activeSection.startsWith('unit-')) return <UnitTesting section={activeSection} />;
    if (activeSection.startsWith('debug-')) return <Debugging section={activeSection} />;
    if (activeSection === 'summary') return <Summary />;
    return <Overview />;
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />
      
      <main className="ml-64 flex-1 p-8 sm:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
           {renderContent()}
        </div>
      </main>

      <AIAssistant />

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
