import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Box, Layers, Sparkles } from 'lucide-react';
import { RubiksCubeDemo } from './RubiksCubeDemo';

export const LiveCubeAppDemo: React.FC = () => {
  const [viewMode, setViewMode] = useState<'live-app' | 'built-in'>('live-app');
  const [iframeKey, setIframeKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const liveUrl = 'https://cube-master-3d.ai.studio/';

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto bg-slate-900/95 rounded-2xl border border-cyan-500/30 shadow-2xl overflow-hidden">
      {/* Top Controller Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Box className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white tracking-tight">3D Cube Master</h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                LIVE APP
              </span>
            </div>
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-mono text-cyan-400/80 hover:text-cyan-300 flex items-center gap-1 transition-colors"
            >
              <span>cube-master-3d.ai.studio</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* View Switcher & Action Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-0.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setViewMode('live-app')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium transition-all ${
                viewMode === 'live-app'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Live App</span>
            </button>
            <button
              onClick={() => setViewMode('built-in')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium transition-all ${
                viewMode === 'built-in'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>3D Solver Guide</span>
            </button>
          </div>

          {viewMode === 'live-app' && (
            <button
              onClick={handleReload}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
              title="Reload Frame"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}

          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-colors"
          >
            <span>Open in Tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main View Area */}
      <div className="relative p-3 sm:p-4 bg-[#050914]">
        {viewMode === 'live-app' ? (
          <div className="relative w-full rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 shadow-inner">
            {isLoading && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center gap-3 z-10">
                <div className="w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-slate-400 font-mono">Loading 3D Cube Master app...</p>
              </div>
            )}
            <iframe
              key={iframeKey}
              src={liveUrl}
              title="3D Cube Master Application"
              className="w-full h-[540px] sm:h-[600px] border-0 block"
              onLoad={() => setIsLoading(false)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        ) : (
          <div className="py-2">
            <RubiksCubeDemo />
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <span>Interactive 3D WebGL simulator with full 360° cube manipulation and algorithm guidance.</span>
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="text-cyan-400 hover:text-cyan-300 font-medium underline underline-offset-2"
        >
          cube-master-3d.ai.studio ↗
        </a>
      </div>
    </div>
  );
};
