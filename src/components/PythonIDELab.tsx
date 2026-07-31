import React, { useState } from 'react';
import { SortExecutionResult } from '../types';
import { VisualizerCanvas } from './VisualizerCanvas';
import { PlaybackControls } from './PlaybackControls';
import { Code2, Play, Sparkles, AlertTriangle, Terminal, CheckCircle2 } from 'lucide-react';

interface PythonIDELabProps {
  currentArray: number[];
}

const TEMPLATES: Record<string, { name: string; code: string }> = {
  bubble: {
    name: "Python Bubble Sort",
    code: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr`
  },
  gnome: {
    name: "Python Gnome Sort (Stupid Sort)",
    code: `def gnome_sort(arr):\n    idx = 0\n    n = len(arr)\n    while idx < n:\n        if idx == 0 or arr[idx] >= arr[idx - 1]:\n            idx += 1\n        else:\n            arr[idx], arr[idx - 1] = arr[idx - 1], arr[idx]\n            idx -= 1\n    return arr`
  },
  comb: {
    name: "Python Comb Sort",
    code: `def comb_sort(arr):\n    n = len(arr)\n    gap = n\n    shrink = 1.3\n    sorted_status = False\n    while not sorted_status:\n        gap = int(gap / shrink)\n        if gap <= 1:\n            gap = 1\n            sorted_status = True\n        for i in range(0, n - gap):\n            if arr[i] > arr[i + gap]:\n                arr[i], arr[i + gap] = arr[i + gap], arr[i]\n                sorted_status = False\n    return arr`
  }
};

export const PythonIDELab: React.FC<PythonIDELabProps> = ({ currentArray }) => {
  const [code, setCode] = useState<string>(TEMPLATES.gnome.code);
  const [result, setResult] = useState<SortExecutionResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const handleRunCustomCode = async () => {
    setLoading(true);
    setError(null);
    setIsPlaying(false);
    setCurrentStepIndex(0);

    try {
      const res = await fetch('/api/python/run_custom_code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          array: currentArray
        })
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        setResult(null);
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(`Server execution error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Auto playback loop
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && result && result.steps) {
      if (currentStepIndex < result.steps.length - 1) {
        timer = setTimeout(() => {
          setCurrentStepIndex((prev) => prev + 1);
        }, speedMs);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIndex, result, speedMs]);

  const steps = result?.steps || [];
  const currentStep = steps[currentStepIndex] || null;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-400" />
            Interactive Python Sorting Code Lab
          </h2>
          <p className="text-xs text-slate-400">
            Write or paste any custom Python sorting function, execute it on your input array, and step through the generated visual animation!
          </p>
        </div>

        {/* Template Quick Loader */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Load Template:</span>
          {Object.entries(TEMPLATES).map(([key, item]) => (
            <button
              key={key}
              onClick={() => {
                setCode(item.code);
                setError(null);
              }}
              className="px-2.5 py-1 rounded-lg text-xs bg-slate-950 text-slate-300 hover:text-emerald-300 border border-slate-800 transition-all cursor-pointer font-medium"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Code Editor on Left, Visualizer on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Python Code Input Box */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col justify-between space-y-4">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Python Sorting Function Editor
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Python 3.10
            </span>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={12}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-y leading-relaxed shadow-inner"
            placeholder="def my_sort(arr): ..."
          />

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Execution Error</p>
                <p className="font-mono text-[11px] mt-0.5">{error}</p>
              </div>
            </div>
          )}

          <button
            onClick={handleRunCustomCode}
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Play className="w-4 h-4 fill-slate-950" />
            )}
            {loading ? 'Compiling & Tracing Python Code...' : 'Run & Visualize Python Code'}
          </button>

        </div>

        {/* Visualizer Output Area */}
        <div className="lg:col-span-7 space-y-4">
          <VisualizerCanvas
            currentStep={currentStep}
            initialArray={currentArray}
            algorithmName={result?.info?.name || 'Custom Python Algorithm'}
            totalSteps={steps.length}
          />

          <PlaybackControls
            isPlaying={isPlaying}
            onPlayToggle={() => setIsPlaying(!isPlaying)}
            onStepForward={() => setCurrentStepIndex((p) => Math.min(p + 1, steps.length - 1))}
            onStepBackward={() => setCurrentStepIndex((p) => Math.max(0, p - 1))}
            onReset={() => {
              setCurrentStepIndex(0);
              setIsPlaying(false);
            }}
            currentStepIndex={currentStepIndex}
            totalSteps={steps.length}
            onStepScrub={(idx) => setCurrentStepIndex(idx)}
            speedMs={speedMs}
            setSpeedMs={setSpeedMs}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
            disabled={steps.length === 0}
          />
        </div>

      </div>

    </div>
  );
};
