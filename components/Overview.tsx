import React from 'react';
import { ShieldCheck, Monitor } from 'lucide-react';

export const Overview: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <header className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-slate-900">Unit Testing and Debugging Seminar</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          A focused educational guide for students on software engineering testing techniques, covering Black Box, White Box, Coverage, and Debugging methods.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-indigo-500 group">
          <div className="flex items-center gap-3 mb-4 text-indigo-600">
            <ShieldCheck size={32} />
            <h2 className="text-2xl font-bold">Testing definition</h2>
          </div>
          <p className="text-slate-700 text-lg group-hover:text-slate-900 transition-colors">
            Finding and fixing bugs early to save time and cost.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-emerald-500 group">
          <div className="flex items-center gap-3 mb-4 text-emerald-600">
            <Monitor size={32} />
            <h2 className="text-2xl font-bold">Unit testing fact</h2>
          </div>
          <p className="text-slate-700 text-lg group-hover:text-slate-900 transition-colors">
            Unit testing is done by developers.
          </p>
        </div>
      </div>

      <div className="mt-12 p-6 bg-slate-100 rounded-lg border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-2">Seminar Code Example:</h3>
        <p className="text-sm text-slate-600 mb-4">
          Throughout this app, we will use variations of this simple calculator code to demonstrate testing and debugging concepts.
        </p>
        <div className="bg-slate-900 text-slate-200 p-4 rounded-md font-mono text-sm overflow-x-auto custom-scrollbar">
          <pre>{`// Simple Calculator Module
function add(a, b) {
  return a + b;
}

function calculateTax(amount) {
  if (amount < 0) return 0;
  return amount * 0.15;
}

module.exports = { add, calculateTax };`}</pre>
        </div>
      </div>
    </div>
  );
};
