import React from 'react';
import { ArrowRight, Download, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO, ASSETS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Greeting */}
            <div className="inline-flex items-center gap-2">
              <span className="text-cyan-400 font-medium text-base sm:text-lg tracking-wide">
                {PERSONAL_INFO.greeting}
              </span>
            </div>

            {/* Main Name Heading */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Suresh{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Sunar
              </span>
            </h1>

            {/* Tagline / Role */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-200">
              {PERSONAL_INFO.role}
            </h2>

            {/* Paragraph Bio */}
            <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              {PERSONAL_INFO.heroBio}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/80 hover:border-cyan-500/60 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 text-cyan-400" />
              </button>
            </div>

            {/* Status Live Tag */}
            <div className="pt-4 flex items-center gap-2 text-xs sm:text-sm text-slate-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-medium text-slate-300">
                {PERSONAL_INFO.status}
              </span>
            </div>
          </div>

          {/* Right Column: 3D Isometric Workstation */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Glowing frame */}
            <div className="relative w-full max-w-md lg:max-w-none group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
              
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-[#080f24] shadow-2xl">
                <img
                  src={ASSETS.heroDesk}
                  alt="Suresh Sunar Workspace 3D"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
                />

                {/* Cyber overlay badges */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>developer.workspace</span>
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/60 text-slate-300 text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Interactive & AI Native</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
