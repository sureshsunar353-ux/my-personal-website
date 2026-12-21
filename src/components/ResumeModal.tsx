import React from 'react';
import { X, Printer, Download, Mail, MapPin, Github, Linkedin, ExternalLink, GraduationCap, Code2, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#0a1020] border border-cyan-500/30 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 no-print">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
              Curriculum Vitae · Suresh Sunar
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white rounded-lg text-xs font-semibold transition-opacity shadow-sm"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="mt-6 space-y-6 text-slate-200">
          {/* Header block */}
          <div className="border-b border-slate-800/80 pb-5">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Suresh Sunar</h1>
            <p className="text-cyan-400 font-medium mt-1 text-sm sm:text-base">
              Student Developer & AI Creator · Class 11 (IT / Computer Science)
            </p>
            <div className="mt-3 flex flex-wrap gap-y-2 gap-x-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                Kathmandu, Nepal
              </span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1.5 hover:text-cyan-300">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                {PERSONAL_INFO.email}
              </a>
              <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-cyan-300">
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                github.com/sureshsunar353-ux
              </a>
              <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-cyan-300">
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                linkedin.com/in/sureshsunar
              </a>
            </div>
          </div>

          {/* Profile Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <span>01</span> · Executive Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Enthusiastic and fast-learning student developer with hands-on experience building full-stack web applications, AI automation pipelines, 2D game prototypes, and Arduino-based IoT hardware. Passionate about blending modern AI tools with software engineering to solve practical problems.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <span>02</span> · Education
            </h2>
            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-sm font-semibold text-white">
                <span>Secondary Education (Class 11 - IT / Computer Science)</span>
                <span className="text-xs text-slate-400 font-mono">2024 - 2026</span>
              </div>
              <p className="text-xs text-cyan-300 font-medium">Kathmandu, Nepal</p>
              <p className="text-xs text-slate-400 mt-1">
                Coursework: Computer Fundamentals, C Programming, Web Technology, Relational Databases, Digital Logic & Circuit Design.
              </p>
            </div>
          </div>

          {/* Key Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <span>03</span> · Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="font-semibold text-white block mb-1">Web & Languages</span>
                <span className="text-slate-400 leading-relaxed">HTML5, CSS3, JavaScript (ES6+), React, TypeScript, Python (Basics), Java</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="font-semibold text-white block mb-1">AI & Hardware</span>
                <span className="text-slate-400 leading-relaxed">Google AI Studio, n8n Automation, Arduino Uno, Sensor Integration, Bluetooth (HC-05)</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="font-semibold text-white block mb-1">Developer Tools</span>
                <span className="text-slate-400 leading-relaxed">Git, GitHub, VS Code, Vite, Tailwind CSS, npm, Figma, Canva</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="font-semibold text-white block mb-1">Databases & Mobile</span>
                <span className="text-slate-400 leading-relaxed">MySQL, Firebase Firestore, Android SDK (Kotlin/XML)</span>
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <span>04</span> · Key Projects
            </h2>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-white font-semibold">
                  <span>AI Video Generator Pipeline</span>
                  <span className="text-cyan-400 font-mono text-[11px]">Google AI Studio · n8n</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Automated end-to-end video creation pipeline turning text prompts into short-form videos with scripted AI voiceovers and automated publishing.
                </p>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-white font-semibold">
                  <span>Smart Home Automation Prototype</span>
                  <span className="text-cyan-400 font-mono text-[11px]">Arduino Uno · Sensors · Bluetooth</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Engineered working microcontroller setup for light controls, smart fan triggers, and gas hazard alerting with automatic safety relay trip.
                </p>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-white font-semibold">
                  <span>3D Cube Solver & 2D Arcade Game</span>
                  <span className="text-cyan-400 font-mono text-[11px]">HTML5 Canvas · 3D Web · JS</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Interactive browser games and geometric 3D visualization algorithms with smooth 60fps animations.
                </p>
              </div>
            </div>
          </div>

          {/* Honors & Activities */}
          <div>
            <h2 className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <span>05</span> · Extracurricular & Competitions
            </h2>
            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
              <p>• Preparing Participant: GCES Inter-School Tech Quiz Competition 2026</p>
              <p>• Active self-directed learner in modern AI workflows and automation tools</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
