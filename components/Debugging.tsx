import React, { useState } from 'react';
import { SectionId } from '../types';
import { Search, Filter, RotateCcw, Cpu, GitBranch, ArrowRight, Check, AlertTriangle, Bug, Code, CheckCircle } from 'lucide-react';

interface DebuggingProps {
  section: SectionId;
}

export const Debugging: React.FC<DebuggingProps> = ({ section }) => {
  
  // -- Induction State --
  const [inductionStep, setInductionStep] = useState(0);

  // -- Deduction State --
  const [deductionSelection, setDeductionSelection] = useState<string>('');
  const [deductionResult, setDeductionResult] = useState<string | null>(null);

  // -- Backtracking State --
  const [stackLevel, setStackLevel] = useState(3);

  // -- Brute Force State --
  const [logs, setLogs] = useState<string[]>([]);

  // -- Cause Elimination State --
  const [modules, setModules] = useState({
    auth: true,
    payment: true,
    ui: true
  });


  // -- Renderers --

  const renderIntro = () => (
    <div className="space-y-10 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                <Bug size={32} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Debugging Lab</h2>
                <p className="text-slate-500">Concepts & Methodology</p>
            </div>
        </div>
        
        <p className="text-xl text-slate-700 leading-relaxed font-medium mb-8">
          Debugging is the process of finding and fixing errors in a program to ensure it works correctly.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-2 text-lg">Error Free Execution</h3>
            <p className="text-emerald-800 text-sm">Ensures the program runs smoothly.</p>
          </div>
          <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-2 text-lg">Quality and Speed</h3>
            <p className="text-blue-800 text-sm">Improves software performance.</p>
          </div>
          <div className="p-6 bg-amber-50 rounded-xl border border-amber-100">
            <h3 className="font-bold text-amber-900 mb-2 text-lg">Efficiency</h3>
            <p className="text-amber-800 text-sm">Saves time by finding issues early.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInduction = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
              <Search className="text-indigo-600" size={28} />
              <h2 className="text-3xl font-bold text-slate-900">Induction</h2>
          </div>
          <p className="text-xl text-slate-700 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl">
            Collecting information about the error and looking for patterns to understand what went wrong.
          </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
        <h3 className="text-lg font-bold text-slate-900 mb-6 border-b pb-2">Inductive Reasoning Lab</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                {inductionStep >= 1 && (
                <div className="flex gap-4 items-start animate-fade-in">
                    <div className="p-2 bg-slate-100 rounded-full"><Search size={20} className="text-slate-500" /></div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex-1">
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Fact 1</span>
                    <p className="text-slate-800">The crash only occurs on Google Chrome.</p>
                    </div>
                </div>
                )}
                
                {inductionStep >= 2 && (
                <div className="flex gap-4 items-start animate-fade-in">
                    <div className="p-2 bg-slate-100 rounded-full"><Search size={20} className="text-slate-500" /></div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex-1">
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Fact 2</span>
                    <p className="text-slate-800">The crash happens specifically when clicking Download PDF.</p>
                    </div>
                </div>
                )}

                {inductionStep >= 3 && (
                <div className="flex gap-4 items-start animate-fade-in">
                    <div className="p-2 bg-indigo-100 rounded-full"><Filter size={20} className="text-indigo-600" /></div>
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg flex-1">
                    <span className="text-xs font-bold text-indigo-400 uppercase block mb-1">Pattern</span>
                    <p className="text-indigo-900">The error is related to Chrome PDF viewer handling.</p>
                    </div>
                </div>
                )}

                {inductionStep >= 4 && (
                <div className="flex gap-4 items-start animate-fade-in">
                    <div className="p-2 bg-emerald-100 rounded-full"><Check size={20} className="text-emerald-600" /></div>
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex-1 shadow-md">
                    <span className="text-xs font-bold text-emerald-500 uppercase block mb-1">Conclusion</span>
                    <p className="text-emerald-900 font-bold">Update the blob generation to use a compatible encoding.</p>
                    </div>
                </div>
                )}
            </div>

            <div className="bg-slate-900 rounded-xl p-6 text-slate-300 font-mono text-sm relative">
                 <div className="absolute top-4 right-4 text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Bug Context</div>
                 <div className="mt-6 space-y-2">
                    <div className="text-slate-500">// Investigation Code Snippet</div>
                    <div><span className="text-purple-400">function</span> <span className="text-yellow-300">downloadReport</span>() {'{'}</div>
                    <div className="pl-4">
                        <span className="text-purple-400">const</span> blob = <span className="text-purple-400">new</span> <span className="text-yellow-300">Blob</span>([data], {'{'} type: <span className="text-green-300">'application/pdf'</span> {'}'});
                    </div>
                    <div className="pl-4 bg-red-900/30 -mx-4 px-4 border-l-2 border-red-500">
                        <span className="text-slate-500">// Crash happens here in Chrome</span>
                    </div>
                    <div className="pl-4">
                         window.open(<span className="text-yellow-300">URL</span>.createObjectURL(blob));
                    </div>
                    <div>{'}'}</div>
                 </div>
                 
                 <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => setInductionStep(prev => Math.min(prev + 1, 4))}
                        disabled={inductionStep >= 4}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2 w-full justify-center"
                    >
                        {inductionStep === 0 ? 'Start Investigation' : inductionStep >= 4 ? 'Case Closed' : 'Next Clue'}
                        <ArrowRight size={18} />
                    </button>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );

  const renderDeduction = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
              <Filter className="text-indigo-600" size={28} />
              <h2 className="text-3xl font-bold text-slate-900">Deduction</h2>
          </div>
          <p className="text-xl text-slate-700 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl">
             Developer lists possible causes of the errors and eliminates unlikely ones until the real issue is found.
          </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
         <div className="grid md:grid-cols-2 gap-8">
            <div>
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2">Hypothesis Testing</h3>
               <div className="p-4 bg-slate-900 text-red-400 font-mono rounded-lg text-sm mb-6 border border-red-900/50">
                 Error: Tax calculation returns NaN
               </div>
               
               <p className="text-slate-600 mb-4 font-medium">Select the most likely cause:</p>
               <div className="space-y-3">
                 {[
                   "Server is down",
                   "API Token expired",
                   "Logical error in calculation",
                   "CSS styling conflict"
                 ].map(cause => (
                   <label key={cause} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${deductionSelection === cause ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-slate-200 hover:bg-slate-50'}`}>
                     <input 
                        type="radio" 
                        name="cause" 
                        value={cause}
                        checked={deductionSelection === cause}
                        onChange={(e) => {
                          setDeductionSelection(e.target.value);
                          setDeductionResult(null);
                        }}
                        className="mr-3 text-indigo-600 w-5 h-5 focus:ring-indigo-500"
                     />
                     <span className="text-slate-800 font-medium">{cause}</span>
                   </label>
                 ))}
               </div>
               <button
                  onClick={() => {
                    if (deductionSelection === "Logical error in calculation") setDeductionResult("correct");
                    else setDeductionResult("incorrect");
                  }}
                  className="mt-6 w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30"
               >
                 Evaluate Hypothesis
               </button>
            </div>
            
            <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-64 flex flex-col items-center justify-center">
                    {!deductionResult && <p className="text-slate-400 font-medium">Evaluation Result</p>}
                    {deductionResult === 'correct' && (
                        <div className="text-center animate-fade-in">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Check size={32} />
                        </div>
                        <h4 className="text-xl font-bold text-emerald-700">Correct!</h4>
                        <p className="text-slate-600 mt-2">Math logic is the only cause that explains a NaN result.</p>
                        </div>
                    )}
                    {deductionResult === 'incorrect' && (
                        <div className="text-center animate-fade-in">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <AlertTriangle size={32} />
                        </div>
                        <h4 className="text-xl font-bold text-red-700">Incorrect</h4>
                        <p className="text-slate-600 mt-2">This cause is unlikely to produce a calculation error.</p>
                        </div>
                    )}
                </div>
                
                <div className="bg-slate-900 p-4 rounded-xl font-mono text-xs text-slate-400">
                    <div className="text-slate-500 mb-2">// Problematic Code</div>
                    <div><span className="text-purple-400">const</span> result = amount * 0.15;</div>
                    <div className="text-emerald-600">// If amount is undefined, result is NaN</div>
                </div>
            </div>
         </div>
      </div>
    </div>
  );

  const renderBacktracking = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
              <RotateCcw className="text-indigo-600" size={28} />
              <h2 className="text-3xl font-bold text-slate-900">Backtracking</h2>
          </div>
          <p className="text-xl text-slate-700 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl">
             Going back through the code step by step to find where the error started.
          </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
         <div className="flex flex-col items-center">
            <h3 className="font-bold text-slate-900 mb-6 w-full text-left">Stack Trace Navigation</h3>
            <div className="w-full max-w-2xl bg-white border border-slate-300 rounded-xl shadow-lg overflow-hidden relative">
               <div className="bg-slate-800 text-white px-6 py-3 text-sm font-mono flex justify-between items-center">
                 <span className="flex items-center gap-2"><Bug size={14}/> Debug Session</span>
                 <span className="text-xs text-slate-400">Thread #1: Main</span>
               </div>
               
               <div className="p-0">
                  {/* Stack Frames */}
                  <div className={`p-6 border-b border-slate-100 transition-all duration-300 ${stackLevel === 3 ? 'bg-red-50 border-l-4 border-l-red-500' : 'opacity-40 grayscale'}`}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-base font-bold text-slate-800">calculateTax(amount)</span>
                      {stackLevel === 3 && <span className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold animate-pulse">CRASH POINT</span>}
                    </div>
                    <p className="text-sm text-slate-600 font-mono mt-2 bg-white/50 p-2 rounded">line 12: return amount * 0.15</p>
                  </div>

                  <div className={`p-6 border-b border-slate-100 transition-all duration-300 ${stackLevel === 2 ? 'bg-amber-50 border-l-4 border-l-amber-500' : 'opacity-40 grayscale'}`}>
                     <div className="flex justify-between items-center">
                      <span className="font-mono text-base font-bold text-slate-800">processUser(user)</span>
                    </div>
                    <p className="text-sm text-slate-600 font-mono mt-2 bg-white/50 p-2 rounded">line 45: calculateTax(user.income)</p>
                  </div>

                  <div className={`p-6 border-b border-slate-100 transition-all duration-300 ${stackLevel === 1 ? 'bg-amber-50 border-l-4 border-l-amber-500' : 'opacity-40 grayscale'}`}>
                     <div className="flex justify-between items-center">
                      <span className="font-mono text-base font-bold text-slate-800">main()</span>
                    </div>
                    <p className="text-sm text-slate-600 font-mono mt-2 bg-white/50 p-2 rounded">line 90: processUser(input)</p>
                  </div>
               </div>
            </div>

            <div className="mt-8 text-center space-y-6">
              <div className="h-12 flex items-center justify-center">
                {stackLevel === 3 && <p className="text-red-600 font-medium bg-red-50 px-4 py-2 rounded-lg border border-red-100">Crash happened here. 'amount' was undefined.</p>}
                {stackLevel === 2 && <p className="text-slate-600 font-medium bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">Checking caller... Passed 'user.income'. Was 'user' loaded correctly?</p>}
                {stackLevel === 1 && <p className="text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-100 flex items-center gap-2"><CheckCircle size={16}/> Origin Found: Input was null at main()!</p>}
              </div>

              <button
                onClick={() => setStackLevel(prev => Math.max(prev - 1, 1))}
                disabled={stackLevel === 1}
                className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2 mx-auto shadow-lg hover:shadow-indigo-500/30 transition-all"
              >
                <RotateCcw size={18} /> Step Back in Stack
              </button>
            </div>
         </div>
      </div>
    </div>
  );

  const renderBruteForce = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
              <Cpu className="text-indigo-600" size={28} />
              <h2 className="text-3xl font-bold text-slate-900">Brute Force / Logging</h2>
          </div>
          <p className="text-xl text-slate-700 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl">
             Print statements or logs are used to track program behavior and find the issue.
          </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="grid md:grid-cols-3 gap-8">
            <div className="col-span-1 space-y-4">
                 <h3 className="font-bold text-slate-900">Injection Points</h3>
                 <div className="bg-slate-900 p-4 rounded-xl font-mono text-xs text-slate-300">
                    <div className="mb-2"><span className="text-purple-400">function</span> process() {'{'}</div>
                    <div className="pl-4 text-slate-500">// Injecting logs...</div>
                    <div className="pl-4 text-emerald-400">console.log("[LOG] Start");</div>
                    <div className="pl-4">...logic...</div>
                    <div className="pl-4 text-emerald-400">console.log("[DEBUG] State", s);</div>
                    <div className="pl-4">...logic...</div>
                    <div>{'}'}</div>
                 </div>
                 <button
                    onClick={() => {
                        const newLogs = [
                        `[LOG] Line 42 Variable X is defined`,
                        `[DEBUG] State changed value equals ${Math.floor(Math.random() * 100)}`,
                        `[INFO] Function entered at ${new Date().toLocaleTimeString()}`,
                        `[WARN] Memory usage at 45%`
                        ];
                        setLogs(prev => [...prev, ...newLogs].slice(-5));
                    }}
                    className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                    <Cpu size={18} /> Generate Logs
                </button>
            </div>

            <div className="col-span-2 bg-slate-900 rounded-xl overflow-hidden flex flex-col h-80 shadow-inner border border-slate-700">
                <div className="bg-slate-800 px-4 py-2 flex justify-between items-center border-b border-slate-700">
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-2"><Code size={12}/> Terminal / Console</span>
                    <button 
                        onClick={() => setLogs([])}
                        className="text-xs text-slate-400 hover:text-white uppercase font-bold"
                    >
                        Clear
                    </button>
                </div>
                <div className="flex-1 p-6 font-mono text-sm space-y-2 overflow-y-auto custom-scrollbar flex flex-col-reverse bg-slate-950">
                    {logs.length === 0 && <span className="text-slate-700 italic text-center mt-10">Waiting for program execution...</span>}
                    {[...logs].reverse().map((log, i) => (
                        <div key={i} className="text-emerald-400 border-b border-slate-800/30 pb-1 animate-fade-in">
                        <span className="text-slate-600 mr-2">{'>'}</span>{log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  const renderCauseElimination = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
              <GitBranch className="text-indigo-600" size={28} />
              <h2 className="text-3xl font-bold text-slate-900">Cause Elimination</h2>
          </div>
          <p className="text-xl text-slate-700 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl">
             Developer disables or modifies certain parts of the code to see if the error disappears.
          </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
         <div className="grid md:grid-cols-2 gap-12">
           <div className="space-y-6">
              <h3 className="font-bold text-slate-700 mb-4 border-b pb-2">Active Modules</h3>
              
              <div className="space-y-3">
                {[
                    { id: 'auth', label: 'Auth Module', state: modules.auth },
                    { id: 'payment', label: 'Payment Logic', state: modules.payment },
                    { id: 'ui', label: 'UI Renderer', state: modules.ui }
                ].map((mod) => (
                    <div key={mod.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full transition-colors ${mod.state ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-300'}`}></div>
                            <span className="font-medium text-slate-700">{mod.label}</span>
                        </div>
                        <button 
                            onClick={() => setModules(prev => ({...prev, [mod.id]: !prev[mod.id as keyof typeof modules]}))}
                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${mod.state ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'}`}
                        >
                            {mod.state ? 'Disable' : 'Enable'}
                        </button>
                    </div>
                ))}
              </div>
           </div>

           <div className="flex flex-col justify-center space-y-4">
             <div className="bg-slate-900 p-6 rounded-xl font-mono text-xs text-slate-400">
                <div className="mb-2 border-b border-slate-800 pb-2">Main Application Loop</div>
                <div className={`${!modules.auth ? 'opacity-30 line-through' : ''} transition-all duration-300`}>import Auth from './auth';</div>
                <div className={`${!modules.payment ? 'opacity-30 line-through' : ''} transition-all duration-300`}>import Payment from './payment';</div>
                <div className={`${!modules.ui ? 'opacity-30 line-through' : ''} transition-all duration-300`}>import UI from './ui';</div>
             </div>

             <div className="flex flex-col justify-center items-center p-8 bg-slate-50 border border-slate-200 rounded-xl flex-grow">
                <h4 className="text-sm font-bold text-slate-400 uppercase mb-6 tracking-widest">Diagnostics</h4>
                
                {!modules.payment ? (
                <div className="text-center animate-fade-in">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Check size={40} />
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">Bug Gone</p>
                    <p className="text-sm text-slate-500 mt-2">The issue is isolated to the <strong>Payment Logic</strong>!</p>
                </div>
                ) : (
                <div className="text-center animate-pulse">
                    <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Bug size={40} />
                    </div>
                    <p className="text-2xl font-bold text-red-600">Bug Active</p>
                    <p className="text-sm text-slate-500 mt-2">System crashing intermittently...</p>
                </div>
                )}
             </div>
           </div>
         </div>
      </div>
    </div>
  );

  switch (section) {
    case 'debug-induction': return renderInduction();
    case 'debug-deduction': return renderDeduction();
    case 'debug-backtracking': return renderBacktracking();
    case 'debug-bruteforce': return renderBruteForce();
    case 'debug-causeelimination': return renderCauseElimination();
    default: return renderIntro();
  }
};