import React from 'react';
import { SectionId, NavItem } from '../types';
import { 
  LayoutDashboard, 
  CheckCircle, 
  Bug, 
  FileText, 
  ChevronRight, 
  Box, 
  Eye, 
  Search, 
  GitBranch, 
  RotateCcw, 
  Cpu, 
  Filter,
  ChevronDown
} from 'lucide-react';

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate }) => {
  const navItems: NavItem[] = [
    { 
      id: 'overview', 
      label: 'Overview', 
      icon: <LayoutDashboard size={20} /> 
    },
    { 
      id: 'unit-intro', 
      label: 'Unit Testing', 
      icon: <CheckCircle size={20} />,
      children: [
        { id: 'unit-intro', label: 'Introduction' },
        { id: 'unit-blackbox', label: 'Black Box Testing', icon: <Box size={16} /> },
        { id: 'unit-whitebox', label: 'White Box (Coverage)', icon: <Eye size={16} /> },
      ]
    },
    { 
      id: 'debug-intro', 
      label: 'Debugging Lab', 
      icon: <Bug size={20} />,
      children: [
        { id: 'debug-intro', label: 'Introduction' },
        { id: 'debug-induction', label: 'Induction', icon: <Search size={16} /> },
        { id: 'debug-deduction', label: 'Deduction', icon: <Filter size={16} /> },
        { id: 'debug-backtracking', label: 'Backtracking', icon: <RotateCcw size={16} /> },
        { id: 'debug-bruteforce', label: 'Brute Force', icon: <Cpu size={16} /> },
        { id: 'debug-causeelimination', label: 'Cause Elimination', icon: <GitBranch size={16} /> },
      ]
    },
    { 
      id: 'summary', 
      label: 'Summary', 
      icon: <FileText size={20} /> 
    },
  ];

  const renderItem = (item: NavItem, depth = 0) => {
    // Check if this item or its children are active
    const isSelfActive = activeSection === item.id;
    const isChildActive = item.children?.some(child => child.id === activeSection);
    const isOpen = isSelfActive || isChildActive;
    
    return (
      <li key={item.id} className="mb-1">
        <button
          onClick={() => onNavigate(item.id)}
          className={`w-full flex items-center px-4 py-3 text-sm transition-all duration-200 rounded-lg
            ${isSelfActive 
              ? 'bg-indigo-600 text-white font-semibold shadow-md' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }
            ${depth > 0 ? 'pl-11 py-2 text-xs' : ''}
          `}
        >
          {item.icon && <span className={`${depth === 0 ? 'mr-3' : 'mr-2'}`}>{item.icon}</span>}
          <span className="flex-grow text-left">{item.label}</span>
          {item.children && (
             <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          )}
        </button>
        
        {item.children && (
          <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
            <ul className="space-y-1">
              {item.children.map(child => renderItem(child, depth + 1))}
            </ul>
          </div>
        )}
      </li>
    );
  };

  return (
    <aside className="w-72 bg-slate-950 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto border-r border-slate-800 z-20 shadow-xl">
      <div className="p-8 border-b border-slate-800 bg-slate-900/50">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Bug className="text-indigo-500 fill-indigo-500/20" size={28} />
          <span>Seminar</span>
        </h1>
        <p className="text-xs font-medium text-slate-500 mt-2 uppercase tracking-wider pl-10">Testing & Debugging</p>
      </div>
      <nav className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        <ul className="space-y-2">
          {navItems.map(item => renderItem(item))}
        </ul>
      </nav>
      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
         <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-xs text-slate-400 font-medium">Interactive Guide</p>
            <p className="text-[10px] text-slate-600 mt-1">v1.0.0</p>
         </div>
      </div>
    </aside>
  );
};