import React, { useState } from 'react';
import { Download, Zap, Puzzle, Users, Sparkles, MapPin, GraduationCap, Mail, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_TRAITS, ASSETS } from '../data/portfolioData';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const getTraitIcon = (iconName: string) => {
    switch (iconName) {
      case 'zap':
        return <Zap className="w-5 h-5 text-cyan-400" />;
      case 'puzzle':
        return <Puzzle className="w-5 h-5 text-cyan-400" />;
      case 'users':
        return <Users className="w-5 h-5 text-cyan-400" />;
      case 'sparkles':
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & Traits */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section Index & Subtitle */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono text-cyan-400 font-semibold tracking-wider">
                02. About Me
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Who I Am
            </h2>

            {/* Paragraph Bio */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {PERSONAL_INFO.aboutBio}
            </p>

            {/* 4 Core Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {ABOUT_TRAITS.map((trait) => (
                <div
                  key={trait.id}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 transition-all text-center flex flex-col items-center justify-center space-y-2 group hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getTraitIcon(trait.icon)}
                  </div>
                  <span className="text-xs font-semibold text-slate-200">
                    {trait.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Download CV CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-md shadow-cyan-500/10 cursor-pointer"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Portrait & Floating Info Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl bg-[#091126] group">
              <img
                src={ASSETS.aboutScenery}
                alt="Suresh Sunar - Student Developer"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent opacity-90" />

              {/* Floating Profile Info Card (matching the screenshot) */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800 shadow-xl space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="font-medium">{PERSONAL_INFO.education}</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="font-medium">{PERSONAL_INFO.location}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-200 pt-1 border-t border-slate-800/80">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="truncate font-mono text-cyan-300">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 text-slate-400 hover:text-cyan-400 rounded transition-colors shrink-0 ml-2"
                    title="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
