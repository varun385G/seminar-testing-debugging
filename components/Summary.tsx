import React from 'react';
import { ClipboardList } from 'lucide-react';

export const Summary: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
       <div className="text-center mb-12">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
            <ClipboardList size={32} />
          </div>
          <h2 className="text-4xl font-bold text-slate-900">Summary</h2>
          <p className="text-slate-600 mt-2">Key Takeaways</p>
       </div>

       <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {[
              "Testing finds failures",
              "Debugging finds causes",
              "Coverage measures test strength",
              "Logs help trace faults",
              "Systematic methods reduce time"
            ].map((item, idx) => (
              <li key={idx} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                 <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-600 text-white rounded-full font-bold text-sm">
                   {idx + 1}
                 </span>
                 <span className="text-lg text-slate-800 font-medium">{item}</span>
              </li>
            ))}
          </ul>
       </div>
    </div>
  );
};
