import React from 'react';
import { AlgorithmInfo } from '../types';
import { BookOpen, Check, Copy, Shield, Cpu } from 'lucide-react';

interface TheoryMatrixProps {
  algorithmsList: AlgorithmInfo[];
}

export const TheoryMatrix: React.FC<TheoryMatrixProps> = ({ algorithmsList }) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const copyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          Algorithms Big-O Complexity & Theoretical Matrix
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
          Comprehensive reference matrix of all supported sorting algorithms with time complexities (Best, Average, Worst), space requirements, stability criteria, and full Python 3 implementations.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
            <tr>
              <th className="p-3">Algorithm</th>
              <th className="p-3">Category</th>
              <th className="p-3">Best Time</th>
              <th className="p-3">Avg Time</th>
              <th className="p-3">Worst Time</th>
              <th className="p-3">Space</th>
              <th className="p-3">Stable</th>
              <th className="p-3">In-Place</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {algorithmsList.map((algo) => (
              <tr key={algo.id} className="hover:bg-slate-950/60 transition-colors">
                <td className="p-3 font-bold text-slate-100 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  {algo.name}
                </td>
                <td className="p-3 font-mono text-slate-400">{algo.category}</td>
                <td className="p-3 font-mono font-bold text-emerald-400">
                  {algo.time_complexity.best}
                </td>
                <td className="p-3 font-mono font-bold text-amber-400">
                  {algo.time_complexity.average}
                </td>
                <td className="p-3 font-mono font-bold text-rose-400">
                  {algo.time_complexity.worst}
                </td>
                <td className="p-3 font-mono text-slate-300">{algo.space_complexity}</td>
                <td className="p-3 font-mono">
                  {algo.stable ? (
                    <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Yes
                    </span>
                  ) : (
                    <span className="text-slate-500">No</span>
                  )}
                </td>
                <td className="p-3 font-mono">
                  {algo.in_place ? (
                    <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Yes
                    </span>
                  ) : (
                    <span className="text-slate-500">No</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards for each algorithm with Python source code */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {algorithmsList.map((algo) => (
          <div
            key={algo.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  {algo.name}
                </h3>
                <button
                  onClick={() => copyCode(algo.id, algo.code)}
                  className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-emerald-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 transition-all cursor-pointer"
                >
                  {copiedId === algo.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedId === algo.id ? 'Copied' : 'Copy Python'}
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {algo.description}
              </p>
            </div>

            {/* Code snippet block */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-3 font-mono text-[11px] text-emerald-300 overflow-x-auto">
              <pre>{algo.code}</pre>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
