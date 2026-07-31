import React, { useState, useEffect, useRef } from 'react';
import { ViewTab, ArrayPreset, SortExecutionResult, AlgorithmInfo } from './types';
import { Header } from './components/Header';
import { ArrayControls } from './components/ArrayControls';
import { VisualizerCanvas } from './components/VisualizerCanvas';
import { PlaybackControls } from './components/PlaybackControls';
import { PythonCodeViewer } from './components/PythonCodeViewer';
import { MetricsPanel } from './components/MetricsPanel';
import { RaceComparisonMode } from './components/RaceComparisonMode';
import { PythonIDELab } from './components/PythonIDELab';
import { TheoryMatrix } from './components/TheoryMatrix';
import { playNote } from './lib/audio';

const DEFAULT_ARRAY = [28, 64, 12, 85, 42, 9, 95, 30, 50, 18, 70, 35];

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('visualizer');
  const [currentArray, setCurrentArray] = useState<number[]>(DEFAULT_ARRAY);
  const [arraySize, setArraySize] = useState<number>(DEFAULT_ARRAY.length);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>('quick_sort');

  const [algorithmsList, setAlgorithmsList] = useState<AlgorithmInfo[]>([]);
  const [sortResult, setSortResult] = useState<SortExecutionResult | null>(null);
  const [loadingTrace, setLoadingTrace] = useState<boolean>(false);

  // Playback States
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Fetch algorithms list from backend
  useEffect(() => {
    fetch('/api/python/algorithms')
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === 'object' && !data.error) {
          setAlgorithmsList(Object.values(data));
        }
      })
      .catch((err) => console.error('Failed to load algorithms:', err));
  }, []);

  // Fetch sorting trace from Python backend whenever algorithm or array changes
  const fetchSortTrace = async (algoId: string, arr: number[]) => {
    setLoadingTrace(true);
    setIsPlaying(false);
    setCurrentStepIndex(0);

    try {
      const res = await fetch('/api/python/sort', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: algoId,
          array: arr
        })
      });
      const data: SortExecutionResult = await res.json();
      setSortResult(data);
    } catch (err) {
      console.error('Error fetching Python sort trace:', err);
    } finally {
      setLoadingTrace(false);
    }
  };

  useEffect(() => {
    fetchSortTrace(selectedAlgorithm, currentArray);
  }, [selectedAlgorithm, currentArray.join(',')]);

  // Handle preset generator
  const handleGenerateArray = (preset: ArrayPreset, size: number, maxVal: number) => {
    let newArr: number[] = [];
    if (preset === 'random') {
      newArr = Array.from({ length: size }, () => Math.floor(Math.random() * (maxVal - 5)) + 5);
    } else if (preset === 'nearly_sorted') {
      newArr = Array.from({ length: size }, (_, i) => Math.floor(((i + 1) / size) * maxVal));
      // Swap a few elements
      for (let k = 0; k < Math.floor(size / 6); k++) {
        const i1 = Math.floor(Math.random() * size);
        const i2 = Math.floor(Math.random() * size);
        [newArr[i1], newArr[i2]] = [newArr[i2], newArr[i1]];
      }
    } else if (preset === 'reversed') {
      newArr = Array.from({ length: size }, (_, i) => Math.floor(((size - i) / size) * maxVal) + 5);
    } else if (preset === 'few_unique') {
      const uniqueVals = [15, 35, 65, 95];
      newArr = Array.from({ length: size }, () => uniqueVals[Math.floor(Math.random() * uniqueVals.length)]);
    } else if (preset === 'pyramid') {
      const mid = Math.floor(size / 2);
      newArr = Array.from({ length: size }, (_, i) => {
        const dist = Math.abs(i - mid);
        return Math.max(10, maxVal - dist * Math.floor(maxVal / (size / 2)));
      });
    }

    setCurrentArray(newArr);
  };

  const handleCustomArraySubmit = (arr: number[]) => {
    setCurrentArray(arr);
  };

  // Playback timer loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const steps = sortResult?.steps || [];

    if (isPlaying && steps.length > 0) {
      if (currentStepIndex < steps.length - 1) {
        timer = setTimeout(() => {
          setCurrentStepIndex((prev) => prev + 1);
        }, speedMs);
      } else {
        setIsPlaying(false);
      }
    }

    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIndex, sortResult, speedMs]);

  // Audio tone effect on step change
  const prevStepRef = useRef<number>(0);
  useEffect(() => {
    if (prevStepRef.current !== currentStepIndex) {
      prevStepRef.current = currentStepIndex;
      const steps = sortResult?.steps || [];
      const step = steps[currentStepIndex];
      if (step) {
        const maxVal = Math.max(...currentArray, 1);
        if (step.swapping && step.swapping.length > 0) {
          const val = step.array[step.swapping[0]] || 10;
          playNote(val, maxVal, Math.min(speedMs, 80), true, isMuted);
        } else if (step.comparing && step.comparing.length > 0) {
          const val = step.array[step.comparing[0]] || 10;
          playNote(val, maxVal, Math.min(speedMs, 60), false, isMuted);
        }
      }
    }
  }, [currentStepIndex, sortResult, isMuted, currentArray, speedMs]);

  const steps = sortResult?.steps || [];
  const currentStep = steps[currentStepIndex] || null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      
      {/* App Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {/* TAB 1: VISUALIZER VIEW */}
        {activeTab === 'visualizer' && (
          <div className="space-y-6">
            
            {/* Input Controls */}
            <ArrayControls
              selectedAlgorithm={selectedAlgorithm}
              setSelectedAlgorithm={setSelectedAlgorithm}
              algorithmsList={algorithmsList}
              currentArray={currentArray}
              onGenerateArray={handleGenerateArray}
              onCustomArraySubmit={handleCustomArraySubmit}
              arraySize={arraySize}
              setArraySize={setArraySize}
              disabled={isPlaying}
            />

            {/* Main Visualizer Stage & Playback */}
            {loadingTrace ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-16 text-center space-y-3">
                <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-sm font-semibold text-slate-300">
                  Executing Python algorithm tracer...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <VisualizerCanvas
                  currentStep={currentStep}
                  initialArray={currentArray}
                  algorithmName={sortResult?.info?.name || 'Sorting Algorithm'}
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
            )}

            {/* Bottom Split: Metrics Panel & Python Source Code Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5">
                <MetricsPanel
                  info={sortResult?.info}
                  metrics={currentStep?.metrics || sortResult?.metrics}
                  totalSteps={steps.length}
                />
              </div>

              <div className="lg:col-span-7">
                <PythonCodeViewer
                  algorithmName={sortResult?.info?.name || selectedAlgorithm}
                  codeString={sortResult?.info?.code || ''}
                  activeLineNumber={currentStep?.line_number}
                  varsState={currentStep?.vars}
                />
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: MULTI-ALGORITHM RACE MODE */}
        {activeTab === 'race' && (
          <RaceComparisonMode
            currentArray={currentArray}
            algorithmsList={algorithmsList}
          />
        )}

        {/* TAB 3: PYTHON IDE CODE LAB */}
        {activeTab === 'ide' && (
          <PythonIDELab currentArray={currentArray} />
        )}

        {/* TAB 4: BIG-O THEORY & COMPLEXITY MATRIX */}
        {activeTab === 'theory' && (
          <TheoryMatrix algorithmsList={algorithmsList} />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 px-6 text-center text-xs text-slate-500">
        <p>
          Python Sorting Visualizer • Powered by Python 3.10 Engine, Express & React • Interactive Algorithm Learning Platform
        </p>
      </footer>

    </div>
  );
}
