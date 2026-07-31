import React from 'react';
import { TraceStep } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Info, HelpCircle } from 'lucide-react';

interface VisualizerCanvasProps {
  currentStep: TraceStep | null;
  initialArray: number[];
  algorithmName?: string;
  totalSteps?: number;
}

export const VisualizerCanvas: React.FC<VisualizerCanvasProps> = ({
  currentStep,
  initialArray,
  algorithmName = 'Sorting Algorithm',
  totalSteps = 0
}) => {
  const array = currentStep ? currentStep.array : initialArray;
  const maxValue = Math.max(...array, 1);
  const comparing = new Set(currentStep?.comparing || []);
  const swapping = new Set(currentStep?.swapping || []);
  const sorted = new Set(currentStep?.sorted || []);
  const pivot = currentStep?.pivot;
  const activeRange = currentStep?.range;

  const showValuesOnBars = array.length <= 45;
  const showIndicesBelow = array.length <= 35;

  return (
    <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4 flex flex-col justify-between min-h-[420px] relative overflow-hidden">
      
      {/* Top Banner: Algorithm Status & Step Description */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Info className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 flex items-center gap-2">
              <span>Python Step {currentStep?.step || 0} of {totalSteps}</span>
              {currentStep?.line_number && (
                <span className="text-[11px] font-mono bg-slate-800 text-emerald-300 px-2 py-0.5 rounded">
                  Python Line #{currentStep.line_number}
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-slate-200 line-clamp-2 mt-0.5">
              {currentStep?.description || `Ready to visualize ${algorithmName}. Click Play or Step to begin.`}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span>
            Default
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
            Comparing
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
            Swap/Write
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block"></span>
            Pivot/Key
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
            Sorted
          </span>
        </div>
      </div>

      {/* Main Bar Chart Container */}
      <div className="relative flex-1 flex items-end justify-center gap-1 sm:gap-1.5 pt-8 pb-4 px-2 min-h-[280px]">
        
        {/* Active Subarray Highlight Range Box */}
        {activeRange && activeRange[0] !== undefined && activeRange[1] !== undefined && (
          <div
            className="absolute bottom-2 top-6 bg-emerald-500/5 border border-emerald-500/20 rounded-lg transition-all duration-200 pointer-events-none"
            style={{
              left: `${(activeRange[0] / array.length) * 100}%`,
              width: `${((activeRange[1] - activeRange[0] + 1) / array.length) * 100}%`
            }}
          >
            <span className="absolute -top-5 left-2 text-[10px] font-mono font-semibold text-emerald-400/80 bg-slate-950 px-1.5 py-0.5 rounded border border-emerald-500/20">
              Subarray [{activeRange[0]}..{activeRange[1]}]
            </span>
          </div>
        )}

        {/* Render Bars */}
        <AnimatePresence mode="popLayout">
          {array.map((value, index) => {
            const isComparing = comparing.has(index);
            const isSwapping = swapping.has(index);
            const isSorted = sorted.has(index);
            const isPivot = pivot === index;

            // Height percentage
            const heightPercent = Math.max(8, (value / maxValue) * 100);

            // Determine Bar Styling
            let barColor = 'bg-indigo-600 border-indigo-500';
            let textColor = 'text-slate-200';
            let shadowEffect = '';

            if (isSwapping) {
              barColor = 'bg-rose-500 border-rose-400';
              textColor = 'text-rose-100 font-bold';
              shadowEffect = 'shadow-lg shadow-rose-500/40 ring-2 ring-rose-400';
            } else if (isComparing) {
              barColor = 'bg-amber-400 border-amber-300';
              textColor = 'text-slate-950 font-bold';
              shadowEffect = 'shadow-lg shadow-amber-400/40 ring-2 ring-amber-300';
            } else if (isPivot) {
              barColor = 'bg-violet-500 border-violet-400';
              textColor = 'text-violet-100 font-bold';
              shadowEffect = 'shadow-lg shadow-violet-500/40 ring-2 ring-violet-300';
            } else if (isSorted) {
              barColor = 'bg-emerald-500 border-emerald-400';
              textColor = 'text-slate-950 font-bold';
              shadowEffect = 'shadow-sm shadow-emerald-500/20';
            }

            return (
              <motion.div
                key={`bar-${index}`}
                layout
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className="flex-1 max-w-[48px] flex flex-col items-center justify-end h-full group relative"
              >
                {/* Bar Value Tooltip on hover */}
                <div className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-slate-900 border border-slate-700 text-slate-100 text-[10px] font-mono px-1.5 py-0.5 rounded shadow-lg pointer-events-none transition-opacity z-20 whitespace-nowrap">
                  val: {value} (idx: {index})
                </div>

                {/* Vertical Bar */}
                <div
                  className={`w-full rounded-t-lg border-t border-x transition-colors duration-150 flex flex-col justify-between items-center py-1 ${barColor} ${shadowEffect}`}
                  style={{ height: `${heightPercent}%` }}
                >
                  {/* Value inside bar */}
                  {showValuesOnBars && (
                    <span className={`text-[10px] font-mono font-bold select-none ${textColor}`}>
                      {value}
                    </span>
                  )}
                </div>

                {/* Index label below */}
                {showIndicesBelow && (
                  <span className="text-[10px] font-mono text-slate-500 mt-1 select-none">
                    {index}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

      </div>

    </div>
  );
};
