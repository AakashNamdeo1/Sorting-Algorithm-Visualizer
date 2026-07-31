export interface AlgorithmInfo {
  id: string;
  name: string;
  category: string;
  time_complexity: {
    best: string;
    average: string;
    worst: string;
  };
  space_complexity: string;
  stable: boolean;
  in_place: boolean;
  description: string;
  code: string;
}

export interface TraceMetrics {
  comparisons: number;
  swaps: number;
  accesses: number;
}

export interface TraceStep {
  step: number;
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number | null;
  range?: [number, number] | null;
  line_number?: number | null;
  description: string;
  vars?: Record<string, any>;
  metrics: TraceMetrics;
}

export interface SortExecutionResult {
  algorithm: string;
  info: AlgorithmInfo;
  input_array: number[];
  steps: TraceStep[];
  metrics: TraceMetrics;
  total_steps: number;
  error?: string;
}

export type ViewTab = 'visualizer' | 'race' | 'ide' | 'theory';

export type ArrayPreset = 
  | 'random' 
  | 'nearly_sorted' 
  | 'reversed' 
  | 'few_unique' 
  | 'already_sorted' 
  | 'pyramid'
  | 'custom';
