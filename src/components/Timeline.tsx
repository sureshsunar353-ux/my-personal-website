import React from 'react';
import { TIMELINE_DATA } from '../data/portfolioData';
import { Calendar, CheckCircle2, Milestone } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section id="timeline" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="space-y-3 mb-14">
          <span className="text-sm font-mono text-cyan-400 font-semibold tracking-wider">
            06. Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Journey
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            A quick timeline of my education, skills and projects.
          </p>
        </div>

        {/* Desktop Horizontal / Responsive Vertical Flow */}
        <div className="relative">
          {/* Timeline track line */}
          <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 opacity-40" />

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {TIMELINE_DATA.map((milestone, idx) => (
              <div
                key={milestone.year}
                className={`relative rounded-2xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between ${
                  milestone.highlight
                    ? 'bg-[#0b1736]/90 border-cyan-500/50 shadow-xl shadow-cyan-500/10'
                    : 'bg-[#091124]/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Milestone Node */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-mono font-bold text-lg shadow-lg shadow-cyan-500/20">
                      {milestone.year.substring(2)}
                    </div>
                    <div>
                      <span className="text-xs font-mono text-cyan-400 block uppercase tracking-wider">
                        Year
                      </span>
                      <h3 className="text-xl font-extrabold text-white">
                        {milestone.year}
                      </h3>
                    </div>
                  </div>

                  {/* Milestone Items */}
                  <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                    {milestone.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {milestone.highlight && (
                  <div className="mt-6 pt-4 border-t border-cyan-500/20 flex items-center gap-2 text-xs font-mono text-cyan-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Current Focus & Expansion</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
