import React, { useState } from 'react';
import { RotateCw, RefreshCw, CheckCircle, Info } from 'lucide-react';

export const RubiksCubeDemo: React.FC = () => {
  const [rotX, setRotX] = useState(-25);
  const [rotY, setRotY] = useState(35);
  const [movesCount, setMovesCount] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSolving, setIsSolving] = useState(false);

  const solutionSteps = [
    { step: 1, name: 'White Cross', formula: "F R U R' U' F'", desc: 'Align edge pieces with white face and matching lateral centers.' },
    { step: 2, name: 'First Layer Corners', formula: "R U R' U'", desc: 'Insert corners to complete the white face and first level.' },
    { step: 3, name: 'Second Layer Edges', formula: "U R U' R' U' F' U F", desc: 'Position equatorial edge pieces without disturbing white base.' },
    { step: 4, name: 'Yellow Cross (OLL)', formula: "F R U R' U' F'", desc: 'Create yellow cross on top face using standard edge orientation.' },
    { step: 5, name: 'Permute Last Layer (PLL)', formula: "R U R' F' R U R' U' R' F R2 U' R'", desc: 'Permute remaining corners and edges to solve all faces.' }
  ];

  const handleRotate = (dir: 'left' | 'right' | 'up' | 'down') => {
    if (dir === 'left') setRotY((y) => y - 30);
    if (dir === 'right') setRotY((y) => y + 30);
    if (dir === 'up') setRotX((x) => x + 25);
    if (dir === 'down') setRotX((x) => x - 25);
  };

  const handleScramble = () => {
    setMovesCount((m) => m + Math.floor(Math.random() * 12) + 8);
    setCurrentStep(0);
    setIsSolving(false);
  };

  const handleNextStep = () => {
    if (currentStep < solutionSteps.length - 1) {
      setCurrentStep((s) => s + 1);
      setMovesCount((m) => m + 4);
    } else {
      setIsSolving(true);
    }
  };

  const colors = {
    U: '#ffffff', // Up: White
    D: '#facc15', // Down: Yellow
    F: '#22c55e', // Front: Green
    B: '#3b82f6', // Back: Blue
    R: '#ef4444', // Right: Red
    L: '#f97316', // Left: Orange
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl mx-auto bg-slate-900/90 rounded-2xl border border-cyan-500/30 p-5 shadow-xl">
      <div className="w-full flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-300">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-cyan-400 font-mono">3D CUBE ENGINE</span>
          <span className="text-slate-400">Moves: <strong className="text-white font-mono">{movesCount}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleScramble}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Scramble
          </button>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="relative w-full h-64 flex items-center justify-center my-4 overflow-hidden rounded-xl bg-radial from-slate-800/80 via-slate-950 to-slate-950 select-none">
        <div
          className="transition-transform duration-300 ease-out"
          style={{
            perspective: 800,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="relative w-28 h-28"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`F-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.F }} />
              ))}
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'rotateY(180deg) translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`B-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.B }} />
              ))}
            </div>

            {/* Right */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'rotateY(90deg) translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`R-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.R }} />
              ))}
            </div>

            {/* Left */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'rotateY(-90deg) translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`L-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.L }} />
              ))}
            </div>

            {/* Top */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'rotateX(90deg) translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`U-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.U }} />
              ))}
            </div>

            {/* Bottom */}
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1 bg-black rounded-lg border border-slate-700 shadow-xl"
              style={{ transform: 'rotateX(-90deg) translateZ(56px)' }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={`D-${i}`} className="rounded-xs shadow-inner" style={{ backgroundColor: colors.D }} />
              ))}
            </div>
          </div>
        </div>

        {/* Orbit Controls Overlay */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-slate-900/80 p-1 rounded-lg border border-slate-700/60 backdrop-blur-xs">
          <button onClick={() => handleRotate('left')} className="p-1 hover:bg-slate-800 text-slate-300 rounded text-xs">↺ Left</button>
          <button onClick={() => handleRotate('right')} className="p-1 hover:bg-slate-800 text-slate-300 rounded text-xs">Right ↻</button>
          <button onClick={() => handleRotate('up')} className="p-1 hover:bg-slate-800 text-slate-300 rounded text-xs">▲ Up</button>
          <button onClick={() => handleRotate('down')} className="p-1 hover:bg-slate-800 text-slate-300 rounded text-xs">▼ Down</button>
        </div>

        {isSolving && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-semibold">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            Cube Solved!
          </div>
        )}
      </div>

      {/* Step by Step CFOP Solver Guide */}
      <div className="w-full bg-slate-950/60 rounded-xl p-3 border border-slate-800 text-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 font-semibold text-cyan-300">
            <Info className="w-3.5 h-3.5" />
            <span>Algorithm Step {solutionSteps[currentStep].step} of 5: {solutionSteps[currentStep].name}</span>
          </div>
          <button
            onClick={handleNextStep}
            className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded text-xs font-medium hover:opacity-90 transition-opacity"
          >
            {currentStep < solutionSteps.length - 1 ? 'Next Move' : 'Reset'}
            <RotateCw className="w-3 h-3 ml-0.5" />
          </button>
        </div>
        <p className="text-slate-400 mb-2 leading-relaxed">{solutionSteps[currentStep].desc}</p>
        <div className="p-2 bg-slate-900 rounded font-mono text-cyan-400 text-center tracking-widest font-semibold border border-slate-800">
          {solutionSteps[currentStep].formula}
        </div>
      </div>
    </div>
  );
};
