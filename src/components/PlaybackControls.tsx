import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Gauge
} from 'lucide-react';

interface PlaybackControlsProps {
  isPlaying: boolean;
  onPlayToggle: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  currentStepIndex: number;
  totalSteps: number;
  onStepScrub: (stepIndex: number) => void;
  speedMs: number;
  setSpeedMs: (speed: number) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  disabled?: boolean;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  onPlayToggle,
  onStepForward,
  onStepBackward,
  onReset,
  currentStepIndex,
  totalSteps,
  onStepScrub,
  speedMs,
  setSpeedMs,
  isMuted,
  setIsMuted,
  disabled = false
}) => {
  const maxStep = Math.max(0, totalSteps - 1);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
      
      {/* Top Row: Timeline Scrubbing Slider */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
          <span>Execution Step Timeline</span>
          <span className="font-mono text-emerald-400">
            {currentStepIndex} / {maxStep} steps
          </span>
        </div>
        
        <input
          type="range"
          min={0}
          max={maxStep}
          value={currentStepIndex}
          onChange={(e) => onStepScrub(Number(e.target.value))}
          disabled={disabled || totalSteps <= 1}
          className="w-full h-2 bg-slate-950 border border-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 disabled:opacity-50"
        />
      </div>

      {/* Main Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        
        {/* Play / Step Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            disabled={disabled}
            title="Reset to initial state"
            className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={onStepBackward}
            disabled={disabled || currentStepIndex <= 0}
            title="Step backward"
            className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all cursor-pointer disabled:opacity-50"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={onPlayToggle}
            disabled={disabled || totalSteps <= 1}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md cursor-pointer ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-slate-950" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-slate-950" />
                Play Visualization
              </>
            )}
          </button>

          <button
            onClick={onStepForward}
            disabled={disabled || currentStepIndex >= maxStep}
            title="Step forward"
            className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all cursor-pointer disabled:opacity-50"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Control & Audio Mute Toggle */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          
          {/* Speed Slider */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <Gauge className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs text-slate-400 font-medium shrink-0">Speed:</span>
            <input
              type="range"
              min={5}
              max={500}
              step={5}
              value={505 - speedMs}
              onChange={(e) => setSpeedMs(505 - Number(e.target.value))}
              disabled={disabled}
              className="w-24 sm:w-28 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <span className="text-xs font-mono text-emerald-400 font-semibold w-10 text-right">
              {Math.round(1000 / speedMs)}/s
            </span>
          </div>

          {/* Mute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              isMuted
                ? 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
            title={isMuted ? 'Unmute Audio Tone' : 'Mute Audio Tone'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

        </div>

      </div>

    </div>
  );
};
