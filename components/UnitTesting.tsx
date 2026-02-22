import React, { useState } from 'react';
import { SectionId, UnitLabTab } from '../types';
import { Play, RotateCw, Activity, Box, Eye, CheckCircle, Code } from 'lucide-react';

interface UnitTestingProps {
  section: SectionId;
}

export const UnitTesting: React.FC<UnitTestingProps> = ({ section }) => {
  const [activeTab, setActiveTab] = useState<UnitLabTab>('functional');
  
  // Functional Lab State
  const [funcA, setFuncA] = useState<number>(0);
  const [funcB, setFuncB] = useState<number>(0);
  const [funcResult, setFuncResult] = useState<number | null>(null);

  // Performance Lab State
  const [perfTime, setPerfTime] = useState<number | null>(null);
  const [isPerfRunning, setIsPerfRunning] = useState(false);

  // Stress Lab State
  const [load, setLoad] = useState(0);

  // Coverage Lab State
  const [coverageRan, setCoverageRan] = useState(false);
  const [coverageType, setCoverageType] = useState<'statement'|'branch'|'path'>('statement');
  const [isScanning, setIsScanning] = useState(false);

  // -- Handlers --

  const runFunctional = () => {
    setFuncResult(Number(funcA) + Number(funcB));
  };

  const runPerformance = () => {
    setIsPerfRunning(true);
    setPerfTime(null);
    const start = performance.now();
    setTimeout(() => {
      const end = performance.now();
      setPerfTime(Math.round(end - start));
      setIsPerfRunning(false);
    }, 1500); // Simulated delay
  };

  const increaseLoad = () => {
    setLoad(prev => Math.min(prev + 20, 100));
  };

  const resetLoad = () => {
    setLoad(0);
  };

  const runCoverage = () => {
    setIsScanning(true);
    setCoverageRan(false);
    setTimeout(() => {
      setIsScanning(false);
      setCoverageRan(true);
    }, 1200);
  };

  // -- Render Helpers --

  const renderIntroContent = () => (
    <div className="space-y-10 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                <CheckCircle size={32} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Unit Testing</h2>
                <p className="text-slate-500">Introduction & Basics</p>
            </div>
        </div>

        <div className="prose prose-slate max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed font-medium">
            Unit testing is a software testing technique where individual components or units of a program are tested separately to ensure they function correctly.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="font-semibold text-slate-900 mb-4">Key Characteristics</h3>
                    <ul className="space-y-3">
                    {[
                        "It is the process of checking small pieces of code.",
                        "Ensures individual parts work properly on their own.",
                        "Unit testing is done by developers.",
                        "A unit refers to a function, method, class or module."
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 shrink-0"></div>
                        <span>{item}</span>
                        </li>
                    ))}
                    </ul>
                </div>
                
                <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-sm overflow-hidden flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2 text-slate-500 border-b border-slate-800 pb-2">
                        <Code size={14} /> <span>calculator.test.js</span>
                    </div>
                    <pre>{`test('adds 1 + 2 to equal 3', () => {
  expect(add(1, 2)).toBe(3);
});`}</pre>
                </div>
            </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
          <Activity size={24} className="text-indigo-600" />
          Interactive Unit Lab
        </h3>
        
        <div className="flex border-b border-slate-200 mb-8">
          {(['functional', 'performance', 'stress'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 text-sm font-semibold capitalize transition-all border-b-2 -mb-px
                ${activeTab === tab 
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="min-h-[250px] p-6 bg-slate-50 rounded-xl border border-slate-200/60">
          {activeTab === 'functional' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900">Functional Testing</h4>
                    <p className="text-sm text-slate-600 mt-1">Verify that inputs A and B produce the correct sum.</p>
                  </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-end">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Input A</label>
                  <input 
                    type="number" 
                    value={funcA} 
                    onChange={(e) => setFuncA(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Input B</label>
                  <input 
                    type="number" 
                    value={funcB} 
                    onChange={(e) => setFuncB(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white" 
                  />
                </div>
                <button 
                  onClick={runFunctional}
                  className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center gap-2"
                >
                  <Play size={18} /> Run Test
                </button>
              </div>
              
              {funcResult !== null && (
                <div className="mt-6 p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex items-center gap-4 animate-slide-up">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 uppercase font-bold">Result Output</span>
                    <span className="text-2xl font-bold text-slate-900">{funcResult}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-8 animate-fade-in">
               <div>
                    <h4 className="font-bold text-slate-900">Performance Testing</h4>
                    <p className="text-sm text-slate-600 mt-1">Simulate execution to measure response latency.</p>
               </div>
               
               <div className="flex items-center gap-6">
                   <button 
                      onClick={runPerformance}
                      disabled={isPerfRunning}
                      className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2 shadow-lg hover:shadow-indigo-500/30"
                    >
                      <RotateCw size={18} className={isPerfRunning ? 'animate-spin' : ''} />
                      {isPerfRunning ? 'Executing...' : 'Run Timer'}
                    </button>
                    
                    {perfTime !== null && !isPerfRunning && (
                      <div className="px-6 py-2 bg-emerald-100 text-emerald-700 rounded-lg border border-emerald-200 font-mono font-bold">
                        {perfTime} ms
                      </div>
                    )}
                </div>

                {isPerfRunning && (
                   <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-500 animate-[width_1.5s_ease-in-out_forwards]" style={{width: '0%'}}></div>
                   </div>
                )}
            </div>
          )}

          {activeTab === 'stress' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                    <h4 className="font-bold text-slate-900">Stress Testing</h4>
                    <p className="text-sm text-slate-600 mt-1">Push the system beyond normal operational capacity.</p>
               </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={increaseLoad}
                  disabled={load >= 100}
                  className="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 shadow-lg hover:shadow-red-500/30"
                >
                  Increase Load (+20%)
                </button>
                <button 
                  onClick={resetLoad}
                  className="px-6 py-3 bg-white text-slate-700 border border-slate-300 font-medium rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Reset System
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                    <span>System Load</span>
                    <span>{load}%</span>
                </div>
                <div className="w-full h-8 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full transition-all duration-500 ease-out 
                        ${load > 90 ? 'bg-red-600' : load > 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${load}%` }}
                  ></div>
                </div>
              </div>

              <div className={`p-4 rounded-xl border text-center font-bold text-lg transition-all duration-300
                ${load > 90 ? 'bg-red-50 border-red-200 text-red-700' : load > 60 ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`
              }>
                Status: {load > 90 ? 'CRASHED' : load > 60 ? 'Struggling' : 'Stable'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderBlackBox = () => (
    <div className="space-y-10 animate-fade-in">
      <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-slate-900 text-white rounded-xl">
                <Box size={32} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Black Box Testing</h2>
                <p className="text-slate-500">Methodology & Types</p>
            </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Definition</h3>
        <p className="text-xl text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-xl border-l-4 border-indigo-600">
          In Black Box testing, the internal structure/design/implementation of the item being tested is not known to the tester.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
             <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Types of Black Box Testing</h3>
             
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-colors group">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-colors">1</div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-2">Equivalence Partitioning</h4>
                        <p className="text-sm text-slate-600">Dividing input data into partitions of equivalent data from which test cases can be derived.</p>
                    </div>
                </div>
             </div>

             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-colors group">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-colors">2</div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-2">Boundary Value Analysis</h4>
                        <p className="text-sm text-slate-600">Testing at the boundaries between partitions.</p>
                    </div>
                </div>
             </div>
        </div>

        <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Tester's View (Code Example)</h3>
            <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-sm h-full shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-slate-800 text-xs px-3 py-1 rounded-bl-lg text-slate-400">Hidden Implementation</div>
                <div className="space-y-4 pt-4">
                    <div className="opacity-50 italic text-slate-500">// We cannot see how 'add' is implemented</div>
                    <div className="text-indigo-400">
                        <span className="text-purple-400">function</span> <span className="text-yellow-300">add</span>(a: <span className="text-blue-400">number</span>, b: <span className="text-blue-400">number</span>): <span className="text-blue-400">number</span>;
                    </div>
                    <div className="border-t border-slate-700 pt-4 mt-4">
                        <div className="text-slate-400 mb-2">// Test Case</div>
                        <div><span className="text-purple-400">const</span> result = <span className="text-yellow-300">add</span>(5, 5);</div>
                        <div className="text-emerald-400">// Expect result to be 10</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  const renderWhiteBox = () => (
    <div className="space-y-10 animate-fade-in">
       <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-indigo-600 text-white rounded-xl">
                <Eye size={32} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">White Box Testing</h2>
                <p className="text-slate-500">Code Coverage & Internal Logic</p>
            </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Definition</h3>
        <p className="text-xl text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-xl border-l-4 border-indigo-600">
           White box testing involves testing the internal structure or workings of an application, as opposed to its functionality.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
           {['Statement Coverage', 'Branch Coverage', 'Path Coverage'].map((type, idx) => (
               <div key={type} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                   <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                       <Activity size={20} />
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2">{type}</h4>
                   <p className="text-sm text-slate-600 flex-grow">
                       {idx === 0 && "Measures the number of lines executed."}
                       {idx === 1 && "Measures if true/false branches are executed."}
                       {idx === 2 && "Measures all possible execution paths."}
                   </p>
               </div>
           ))}
      </div>
      
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900">Code Coverage Lab</h3>
            <div className="flex bg-slate-100 rounded-lg p-1">
              {(['statement', 'branch', 'path'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setCoverageType(t)}
                  className={`px-4 py-1.5 text-xs font-bold uppercase rounded-md transition-all
                    ${coverageType === t 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
             <div className="relative bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-sm overflow-hidden min-h-[350px] shadow-inner">
                {isScanning && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,1)] z-20 animate-[scan_1.5s_linear_infinite]"></div>
                )}
                <div className="space-y-1 relative z-10">
                   {getCodeLines(coverageRan, coverageType).map((line, i) => (
                     <div key={i} className={`flex items-center ${line.highlight} transition-colors duration-500 rounded px-1 -mx-1`}>
                       <span className="w-8 text-slate-600 select-none text-right mr-4 text-xs">{i+1}</span>
                       <span className="flex-1">{line.text}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="flex flex-col justify-center space-y-8">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-800 mb-4">Coverage Analysis</h4>
                    <p className="text-sm text-slate-600 mb-6">
                        Run the analysis to visualize which parts of the code are covered by the current test suite based on the selected coverage criteria.
                    </p>
                    <button 
                        onClick={runCoverage}
                        disabled={isScanning}
                        className="w-full py-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70 flex justify-center items-center gap-2 shadow-lg hover:shadow-indigo-500/30"
                    >
                        {isScanning ? 'Analyzing Code Structure...' : 'Run Coverage Analysis'}
                        {!isScanning && <Play size={18} fill="currentColor" />}
                    </button>
                </div>

                {coverageRan && (
                   <div className="flex items-center justify-between p-6 bg-emerald-50 border border-emerald-100 rounded-xl animate-fade-in">
                       <div>
                           <span className="block text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">Total Coverage</span>
                           <span className="text-3xl font-bold text-slate-900">
                             {coverageType === 'statement' ? '85%' : coverageType === 'branch' ? '70%' : '50%'}
                           </span>
                       </div>
                       <div className="h-12 w-12 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin"></div>
                   </div>
                )}
             </div>
        </div>
      </div>
    </div>
  );

  const getCodeLines = (ran: boolean, type: string) => {
    const base = [
      { text: "function calculateDiscount(price, isMember) {", type: 'def' },
      { text: "  let discount = 0;", type: 'stmt' },
      { text: "  if (price > 100) {", type: 'branch' },
      { text: "    discount = 10;", type: 'stmt' },
      { text: "  } else {", type: 'branch' },
      { text: "    discount = 5;", type: 'stmt' },
      { text: "  }", type: 'endbranch' },
      { text: "  if (isMember) {", type: 'branch' },
      { text: "    discount += 5;", type: 'stmt' },
      { text: "  }", type: 'endbranch' },
      { text: "  return discount;", type: 'stmt' },
      { text: "}", type: 'end' },
    ];

    if (!ran) return base.map(l => ({ ...l, highlight: '' }));

    return base.map((l, i) => {
      let bg = '';
      if (type === 'statement') {
        if (i === 5) bg = 'bg-red-500/10 text-red-200';
        else if (l.type !== 'def' && l.type !== 'end') bg = 'bg-emerald-500/10 text-emerald-200';
      } else if (type === 'branch') {
        if (i === 4 || i === 5) bg = 'bg-red-500/10 text-red-200';
        else if (l.type !== 'def' && l.type !== 'end') bg = 'bg-emerald-500/10 text-emerald-200';
      } else if (type === 'path') {
        if (i > 3 && i < 7) bg = 'bg-red-500/10 text-red-200';
        else if (l.type !== 'def' && l.type !== 'end') bg = 'bg-emerald-500/10 text-emerald-200';
      }
      if (l.type === 'def' || l.type === 'end') bg = 'opacity-50';
      return { ...l, highlight: bg };
    });
  };

  if (section === 'unit-blackbox') return renderBlackBox();
  if (section === 'unit-whitebox') return renderWhiteBox();
  return renderIntroContent();
};