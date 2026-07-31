import React from 'react';
import { Code2, Terminal, Copy, Check } from 'lucide-react';

interface PythonCodeViewerProps {
  algorithmName: string;
  codeString: string;
  activeLineNumber?: number | null;
  varsState?: Record<string, any>;
}

export const PythonCodeViewer: React.FC<PythonCodeViewerProps> = ({
  algorithmName,
  codeString,
  activeLineNumber,
  varsState = {}
}) => {
  const [copied, setCopied] = React.useState(false);
  const codeLines = codeString ? codeString.split('\n') : [];

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col justify-between space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-100 tracking-tight">
            Python Source Code ({algorithmName})
          </h3>
        </div>
        
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>

      {/* Code Block with Line Highlighting */}
      <div className="bg-slate-950 rounded-xl border border-slate-800/80 p-3.5 font-mono text-xs overflow-x-auto max-h-[320px] scrollbar-thin scrollbar-thumb-slate-800">
        {codeLines.map((line, index) => {
          const lineNumber = index + 1;
          const isActive = activeLineNumber === lineNumber;

          return (
            <div
              key={`line-${lineNumber}`}
              className={`flex items-center px-2 py-0.5 rounded transition-colors ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 font-semibold border-l-2 border-emerald-400 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900/60'
              }`}
            >
              <span className="w-8 shrink-0 text-slate-600 select-none text-[11px] text-right pr-3">
                {lineNumber}
              </span>
              <pre className="whitespace-pre flex-1">{line}</pre>
            </div>
          );
        })}
      </div>

      {/* Live Python Variable State Inspector */}
      {varsState && Object.keys(varsState).length > 0 && (
        <div className="bg-slate-950/90 border border-slate-800/80 rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5" />
            Live Python Scope Variables:
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {Object.entries(varsState).map(([key, val]) => (
              <span
                key={key}
                className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-200"
              >
                <span className="text-emerald-400">{key}</span> ={' '}
                <span className="text-amber-300 font-bold">{String(val)}</span>
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
