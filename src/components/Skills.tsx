import React, { useState } from 'react';
import { SkillCategory, SkillLevel } from '../types/portfolio';
import { SKILLS_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const categories: SkillCategory[] = [
    'All',
    'Languages',
    'Frameworks & DB',
    'Hardware & Tools',
    'AI & Automation'
  ];

  const filteredSkills = activeCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === activeCategory);

  const getSkillLogo = (type: string) => {
    switch (type) {
      case 'html':
        return (
          <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center font-black text-orange-500 text-lg border border-orange-500/30">
            5
          </div>
        );
      case 'css':
        return (
          <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center font-black text-blue-400 text-lg border border-blue-500/30">
            3
          </div>
        );
      case 'js':
        return (
          <div className="w-10 h-10 rounded-lg bg-yellow-500/15 flex items-center justify-center font-black text-yellow-400 text-sm border border-yellow-500/30">
            JS
          </div>
        );
      case 'java':
        return (
          <div className="w-10 h-10 rounded-lg bg-amber-600/15 flex items-center justify-center text-amber-500 border border-amber-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 19c2.5 1 7.5 1 10 0-1-1-2.5-1-4-1s-4.5.5-6 1zm7.5-3.5c1.5.5 3 .5 4 0-1-.5-2.5-.5-3.5 0s-2.5.5-3.5 0c-.5.5 1.5.5 3 0zm-5.5-2c2 .5 5 .5 7 0-1-.5-2-.5-3 0s-3 .5-4 0zM12 2C8 6 12 8 11 11c-.5 1-2 2-2 3.5 0 2 2.5 3.5 6 3.5s6-1.5 6-3.5c0-1.5-1.5-2.5-2-3.5-1-3 3-5-1-9-.5 1.5-1.5 2.5-2 3.5-.5-1-1.5-2-2-3.5z" />
            </svg>
          </div>
        );
      case 'python':
        return (
          <div className="w-10 h-10 rounded-lg bg-sky-600/15 flex items-center justify-center text-sky-400 border border-sky-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c-3.3 0-5 1.5-5 3.5V8h5v1.5H5.5C3.5 9.5 2 11.2 2 14.5s1.5 5 4.5 5H8v-2.5c0-1.7 1.3-3 3-3h5c1.7 0 3-1.3 3-3V5.5C19 3.5 17.3 2 12 2zm-2.5 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5 18c3.3 0 5-1.5 5-3.5V16h-5v-1.5h6.5c2 0 3.5-1.7 3.5-5s-1.5-5-4.5-5H16v2.5c0 1.7-1.3 3-3 3H8c-1.7 0-3 1.3-3 3v5.5C5 20.5 6.7 22 12 22zm2.5-2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
            </svg>
          </div>
        );
      case 'arduino':
        return (
          <div className="w-10 h-10 rounded-lg bg-teal-500/15 flex items-center justify-center font-bold text-teal-400 text-sm border border-teal-500/30">
            ∞
          </div>
        );
      case 'git':
        return (
          <div className="w-10 h-10 rounded-lg bg-red-500/15 flex items-center justify-center text-red-400 border border-red-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="18" r="3" />
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M18 15V9a3 3 0 0 0-3-3H9" />
              <path d="M6 9v6" />
            </svg>
          </div>
        );
      case 'firebase':
        return (
          <div className="w-10 h-10 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-400 border border-amber-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.5 16.5L6.8 2.2a.5.5 0 0 1 .9-.2l3.4 6.4-6.6 8.1zm15 0l-2-12.8a.5.5 0 0 0-.9-.2l-8.3 15.6 11.2-2.6zm-15.6 1.4l7.1 4.1a1 1 0 0 0 1 0l7.1-4.1-7.6-4.7-7.6 4.7z" />
            </svg>
          </div>
        );
      case 'n8n':
        return (
          <div className="w-10 h-10 rounded-lg bg-pink-500/15 flex items-center justify-center font-mono font-bold text-pink-400 text-xs border border-pink-500/30">
            n8n
          </div>
        );
      case 'googleai':
        return (
          <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center font-bold text-blue-400 text-sm border border-blue-500/30">
            G
          </div>
        );
      case 'android':
        return (
          <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 7.8l1.4-2.4a.5.5 0 0 0-.9-.5l-1.4 2.5a8.7 8.7 0 0 0-9.2 0L6 4.9a.5.5 0 0 0-.9.5l1.4 2.4A7.8 7.8 0 0 0 3 14.5h18a7.8 7.8 0 0 0-3.5-6.7zM8 12a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM3 16h18v1H3v-1zm2 3h14v1H5v-1z" />
            </svg>
          </div>
        );
      case 'vscode':
        return (
          <div className="w-10 h-10 rounded-lg bg-sky-500/15 flex items-center justify-center font-bold text-sky-400 border border-sky-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 2.5L7 11.5l-4-3.5L1 9.5l4 3.5-4 3.5 2 1.5 4-3.5 10.5 9 5.5-2.5V5l-5.5-2.5zM17 17.5l-6-5.5 6-5.5v11z" />
            </svg>
          </div>
        );
      case 'figma':
        return (
          <div className="w-10 h-10 rounded-lg bg-purple-500/15 flex items-center justify-center font-bold text-purple-400 text-sm border border-purple-500/30">
            Fg
          </div>
        );
      case 'mysql':
        return (
          <div className="w-10 h-10 rounded-lg bg-cyan-600/15 flex items-center justify-center text-cyan-400 border border-cyan-500/30">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
          </div>
        );
      case 'canva':
        return (
          <div className="w-10 h-10 rounded-lg bg-teal-400/15 flex items-center justify-center font-bold text-teal-300 text-sm border border-teal-400/30">
            C
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-cyan-400 text-sm">
            {type.substring(0, 2).toUpperCase()}
          </div>
        );
    }
  };

  const getLevelBadge = (level: SkillLevel) => {
    switch (level) {
      case 'Advanced':
        return (
          <span className="text-[11px] font-medium text-cyan-300">
            Advanced
          </span>
        );
      case 'Intermediate':
        return (
          <span className="text-[11px] font-medium text-slate-300">
            Intermediate
          </span>
        );
      case 'Learning':
      default:
        return (
          <span className="text-[11px] font-medium text-slate-400">
            Learning
          </span>
        );
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="space-y-3 mb-10">
          <span className="text-sm font-mono text-cyan-400 font-semibold tracking-wider">
            04. Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Skills
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Technologies and tools I'm familiar with and currently learning.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 5-Column Skill Grid (matching the screenshot layout) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-[#091124]/90 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3 group hover:-translate-y-1 shadow-lg"
            >
              {/* Technology Icon */}
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                {getSkillLogo(skill.iconType)}
              </div>

              {/* Skill Name */}
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </h3>

              {/* Level indicator */}
              <div className="pt-1">
                {getLevelBadge(skill.level)}
              </div>

              {/* Subtle proficiency track */}
              <div className="w-full bg-slate-800/80 rounded-full h-1 overflow-hidden mt-1">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
