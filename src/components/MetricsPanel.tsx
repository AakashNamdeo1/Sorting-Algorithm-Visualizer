import React from 'react';
import { AlgorithmInfo, TraceMetrics } from '../types';
import { Activity, Clock, Database, Layers, ShieldCheck } from 'lucide-react';

interface MetricsPanelProps {
  info?: AlgorithmInfo;
  metrics?: TraceMetrics;
  totalSteps?: number;
}

export const MetricsPanel: React.FC<MetricsPanelProps> = ({
  info,
  metrics = { comparisons: 0, swaps: 0, accesses: 0 },
  totalSteps = 0
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Activity className="w-4 h-4 text-emerald-400" />
        <h3 className="text-sm font-bold text-slate-100 tracking-tight">
          Execution Metrics & Complexity Specs
        </h3>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-400" />
            Comparisons
          </span>
          <span className="text-xl font-bold font-mono text-amber-400">
            {metrics.comparisons}
          </span>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Layers className="w-3 h-3 text-rose-400" />
            Swaps / Writes
          </span>
          <span className="text-xl font-bold font-mono text-rose-400">
            {metrics.swaps}
          </span>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Database className="w-3 h-3 text-indigo-400" />
            Array Accesses
          </span>
          <span className="text-xl font-bold font-mono text-indigo-400">
            {metrics.accesses}
          </span>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3 h-3 text-emerald-400" />
            Total Frames
          </span>
          <span className="text-xl font-bold font-mono text-emerald-400">
            {totalSteps}
          </span>
        </div>

      </div>

      {/* Big-O Specs Summary */}
      {info && (
        <div className="bg-slate-950/80 rounded-xl p-3.5 border border-slate-800/80 space-y-3">
          <p className="text-xs text-slate-300 leading-relaxed">
            {info.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Best Case:</span>
              <span className="font-mono font-bold text-emerald-400">
                {info.time_complexity.best}
              </span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Average Case:</span>
              <span className="font-mono font-bold text-amber-400">
                {info.time_complexity.average}
              </span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Worst Case:</span>
              <span className="font-mono font-bold text-rose-400">
                {info.time_complexity.worst}
              </span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Space / Stability:</span>
              <span className="font-mono font-bold text-slate-200 flex items-center gap-1">
                {info.space_complexity}
                {info.stable && (
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1 py-0.2 rounded">
                    Stable
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
