import React, { useState } from 'react';
import { ArrayPreset } from '../types';
import { Shuffle, RefreshCw, Sliders, ArrowDownUp, Check } from 'lucide-react';

interface ArrayControlsProps {
  selectedAlgorithm: string;
  setSelectedAlgorithm: (algo: string) => void;
  algorithmsList: Array<{ id: string; name: string; category: string }>;
  currentArray: number[];
  onGenerateArray: (preset: ArrayPreset, size: number, maxVal: number) => void;
  onCustomArraySubmit: (array: number[]) => void;
  arraySize: number;
  setArraySize: (size: number) => void;
  disabled?: boolean;
}

export const ArrayControls: React.FC<ArrayControlsProps> = ({
  selectedAlgorithm,
  setSelectedAlgorithm,
  algorithmsList,
  currentArray,
  onGenerateArray,
  onCustomArraySubmit,
  arraySize,
  setArraySize,
  disabled = false
}) => {
  const [customInput, setCustomInput] = useState<string>(currentArray.join(', '));
  const [activePreset, setActivePreset] = useState<ArrayPreset>('random');
  const [maxValue, setMaxValue] = useState<number>(100);
  const [inputError, setInputError] = useState<string | null>(null);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError(null);
    const parsed = customInput
      .split(',')
      .map((x) => x.trim())
      .filter((x) => x.length > 0)
      .map((x) => Number(x));

    if (parsed.length < 2) {
      setInputError('Please enter at least 2 numbers separated by commas.');
      return;
    }
    if (parsed.some((x) => isNaN(x))) {
      setInputError('Please enter valid integers only.');
      return;
    }
    if (parsed.length > 120) {
      setInputError('Maximum 120 numbers allowed.');
      return;
    }

    setActivePreset('custom');
    setArraySize(parsed.length);
    onCustomArraySubmit(parsed);
  };

  const handlePresetClick = (preset: ArrayPreset) => {
    setActivePreset(preset);
    setInputError(null);
    onGenerateArray(preset, arraySize, maxValue);
  };

  return (
    <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
      
      {/* Top Row: Algorithm Selector & Preset Badges */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        
        {/* Algorithm Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap">
            <ArrowDownUp className="w-4 h-4 text-emerald-400" />
            Algorithm:
          </label>
          <select
            value={selectedAlgorithm}
            onChange={(e) => setSelectedAlgorithm(e.target.value)}
            disabled={disabled}
            className="bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-sm text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer shadow-inner disabled:opacity-50"
          >
            {algorithmsList.map((algo) => (
              <option key={algo.id} value={algo.id} className="bg-slate-900 text-slate-100">
                {algo.name} ({algo.category})
              </option>
            ))}
          </select>
        </div>

        {/* Array Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400 mr-1">Presets:</span>
          
          <button
            onClick={() => handlePresetClick('random')}
            disabled={disabled}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activePreset === 'random'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Shuffle className="w-3 h-3 text-emerald-400" />
            Random
          </button>

          <button
            onClick={() => handlePresetClick('nearly_sorted')}
            disabled={disabled}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activePreset === 'nearly_sorted'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Nearly Sorted
          </button>

          <button
            onClick={() => handlePresetClick('reversed')}
            disabled={disabled}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activePreset === 'reversed'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Reversed (Worst Case)
          </button>

          <button
            onClick={() => handlePresetClick('few_unique')}
            disabled={disabled}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activePreset === 'few_unique'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Few Unique
          </button>

          <button
            onClick={() => handlePresetClick('pyramid')}
            disabled={disabled}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activePreset === 'pyramid'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Pyramid
          </button>

          <button
            onClick={() => handlePresetClick('random')}
            disabled={disabled}
            title="Generate new random array"
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all ml-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Bottom Row: Sliders & Custom Input Form */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* Custom Input Array */}
        <form onSubmit={handleCustomSubmit} className="md:col-span-7 flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
            <span>Custom Input Array (comma-separated):</span>
            <span className="text-[11px] text-slate-500">
              {currentArray.length} elements
            </span>
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. 45, 12, 89, 30, 25, 90, 10, 60"
              disabled={disabled}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs sm:text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-mono"
            />
            <button
              type="submit"
              disabled={disabled}
              className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1 shadow-sm whitespace-nowrap disabled:opacity-50 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Apply Array
            </button>
          </div>
          {inputError && (
            <p className="text-[11px] text-rose-400 font-medium">{inputError}</p>
          )}
        </form>

        {/* Sliders: Size & Max Range */}
        <div className="md:col-span-5 flex flex-col sm:flex-row items-center justify-end gap-4 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
          
          {/* Size Slider */}
          <div className="w-full flex-1 flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Sliders className="w-3 h-3 text-emerald-400" />
                Array Size:
              </span>
              <span className="font-semibold text-emerald-400 font-mono">{arraySize}</span>
            </div>
            <input
              type="range"
              min={5}
              max={80}
              value={arraySize}
              onChange={(e) => {
                const newSize = Number(e.target.value);
                setArraySize(newSize);
                onGenerateArray(activePreset, newSize, maxValue);
              }}
              disabled={disabled}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Max Value Slider */}
          <div className="w-full flex-1 flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Max Value:</span>
              <span className="font-semibold text-slate-200 font-mono">{maxValue}</span>
            </div>
            <input
              type="range"
              min={20}
              max={200}
              value={maxValue}
              onChange={(e) => {
                const newMax = Number(e.target.value);
                setMaxValue(newMax);
                onGenerateArray(activePreset, arraySize, newMax);
              }}
              disabled={disabled}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

        </div>

      </div>

    </section>
  );
};
