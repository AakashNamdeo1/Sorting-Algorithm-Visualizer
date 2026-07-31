import React, { useState, useEffect } from 'react';
import { SortExecutionResult } from '../types';
import { Zap, Play, Pause, RotateCcw, CheckCircle, BarChart2 } from 'lucide-react';

interface RaceComparisonModeProps {
  currentArray: number[];
  algorithmsList: Array<{ id: string; name: string; category: string }>;
}

export const RaceComparisonMode: React.FC<RaceComparisonModeProps> = ({
  currentArray,
  algorithmsList
}) => {
  const [selectedAlgos, setSelectedAlgos] = useState<string[]>([
    'quick_sort',
    'merge_sort',
    'heap_sort',
    'bubble_sort'
  ]);
  const [raceResults, setRaceResults] = useState<SortExecutionResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const toggleAlgoSelection = (id: string) => {
    if (selectedAlgos.includes(id)) {
      if (selectedAlgos.length > 2) {
        setSelectedAlgos(selectedAlgos.filter((x) => x !== id));
      }
    } else {
      if (selectedAlgos.length < 6) {
        setSelectedAlgos([...selectedAlgos, id]);
      }
    }
  };

  const runRace = async () => {
    setLoading(true);
    setIsPlaying(false);
    setStepIndex(0);
    try {
      const res = await fetch('/api/python/compare_all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithms: selectedAlgos,
          array: currentArray
        })
      });
      const data = await res.json();
      setRaceResults(data.comparisons || []);
    } catch (err) {
      console.error('Race execution error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runRace();
  }, [currentArray, selectedAlgos.join(',')]);

  // Max steps across all race results
  const maxStepsAll = Math.max(...raceResults.map((r) => r.total_steps || 0), 1);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && stepIndex < maxStepsAll - 1) {
      timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 30);
    } else if (stepIndex >= maxStepsAll - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, maxStepsAll]);

  const maxVal = Math.max(...currentArray, 1);

  return (
    <div className="space-y-6">
      
      {/* Selection Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Multi-Algorithm Race & Side-by-Side Benchmark
            </h2>
            <p className="text-xs text-slate-400">
              Run up to 6 Python sorting algorithms simultaneously on the identical input array ({currentArray.length} items).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setStepIndex(0);
                setIsPlaying(false);
              }}
              className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all cursor-pointer"
              title="Reset Race"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={loading || raceResults.length === 0}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 shadow-md cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-slate-950" /> Pause Race
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-slate-950" /> Start Race Animation
                </>
              )}
            </button>
          </div>
        </div>

        {/* Algorithm Selection Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 mr-2">Select 2 to 6 Competitors:</span>
          {algorithmsList.map((algo) => {
            const isSelected = selectedAlgos.includes(algo.id);
            return (
              <button
                key={algo.id}
                onClick={() => toggleAlgoSelection(algo.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {algo.name}
              </button>
            );
          })}
        </div>

        {/* Timeline Slider */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400 shrink-0">
            Race Frame: {stepIndex} / {maxStepsAll - 1}
          </span>
          <input
            type="range"
            min={0}
            max={maxStepsAll - 1}
            value={stepIndex}
            onChange={(e) => setStepIndex(Number(e.target.value))}
            className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>

      {/* Grid of Concurrent Visualizers */}
      {loading ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm font-semibold text-slate-300">
            Running Python algorithm traces in parallel...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {raceResults.map((result) => {
            const steps = result.steps || [];
            const safeIdx = Math.min(stepIndex, steps.length - 1);
            const curStep = steps[safeIdx] || steps[0];
            const arr = curStep ? curStep.array : currentArray;
            const comparing = new Set(curStep?.comparing || []);
            const swapping = new Set(curStep?.swapping || []);
            const isFinished = safeIdx >= steps.length - 1;

            return (
              <div
                key={result.algorithm}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between space-y-3"
              >
                {/* Title & Finish Badge */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">
                      {result.info?.name || result.algorithm}
                    </h3>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {result.total_steps} total steps
                    </span>
                  </div>

                  {isFinished ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <CheckCircle className="w-3 h-3" /> Finished
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                      Step {safeIdx + 1}
                    </span>
                  )}
                </div>

                {/* Mini Visualizer Canvas */}
                <div className="h-[180px] bg-slate-950 rounded-xl p-3 border border-slate-800 flex items-end justify-center gap-0.5">
                  {arr.map((val, idx) => {
                    const isC = comparing.has(idx);
                    const isS = swapping.has(idx);
                    const hP = Math.max(8, (val / maxVal) * 100);

                    let bg = 'bg-indigo-600';
                    if (isS) bg = 'bg-rose-500';
                    else if (isC) bg = 'bg-amber-400';
                    else if (isFinished) bg = 'bg-emerald-500';

                    return (
                      <div
                        key={idx}
                        className={`flex-1 rounded-t ${bg} transition-colors duration-100`}
                        style={{ height: `${hP}%` }}
                      ></div>
                    );
                  })}
                </div>

                {/* Mini Metrics */}
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-slate-500 block">Comparisons:</span>
                    <span className="font-bold text-amber-400">
                      {curStep?.metrics?.comparisons || 0}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Swaps / Writes:</span>
                    <span className="font-bold text-rose-400">
                      {curStep?.metrics?.swaps || 0}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Summary Leaderboard */}
      {!loading && raceResults.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-emerald-400" />
            Race Efficiency Leaderboard
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="p-2.5">Rank</th>
                  <th className="p-2.5">Algorithm</th>
                  <th className="p-2.5">Total Steps</th>
                  <th className="p-2.5">Comparisons</th>
                  <th className="p-2.5">Swaps</th>
                  <th className="p-2.5">Big-O Average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {[...raceResults]
                  .sort((a, b) => (a.total_steps || 0) - (b.total_steps || 0))
                  .map((res, rank) => (
                    <tr key={res.algorithm} className="hover:bg-slate-950/50 transition-colors">
                      <td className="p-2.5 font-bold font-mono text-emerald-400">
                        #{rank + 1}
                      </td>
                      <td className="p-2.5 font-semibold text-slate-100">
                        {res.info?.name || res.algorithm}
                      </td>
                      <td className="p-2.5 font-mono text-slate-200">
                        {res.total_steps}
                      </td>
                      <td className="p-2.5 font-mono text-amber-400 font-semibold">
                        {res.metrics?.comparisons}
                      </td>
                      <td className="p-2.5 font-mono text-rose-400 font-semibold">
                        {res.metrics?.swaps}
                      </td>
                      <td className="p-2.5 font-mono text-slate-400">
                        {res.info?.time_complexity?.average || 'N/A'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
