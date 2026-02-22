export type SectionId = 
  | 'overview'
  | 'unit-intro'
  | 'unit-blackbox'
  | 'unit-whitebox'
  | 'debug-intro'
  | 'debug-induction'
  | 'debug-deduction'
  | 'debug-backtracking'
  | 'debug-bruteforce'
  | 'debug-causeelimination'
  | 'summary';

export interface NavItem {
  id: SectionId;
  label: string;
  icon?: React.ReactNode;
  children?: NavItem[];
}

export type UnitLabTab = 'functional' | 'performance' | 'stress';
