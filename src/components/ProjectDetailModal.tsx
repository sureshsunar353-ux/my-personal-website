import React, { useState, useEffect } from 'react';
import { ProjectItem } from '../types/portfolio';
import { ArrowLeft, Check, ExternalLink, Github, Play, X, Sparkles, Terminal } from 'lucide-react';
import { GameRunnerDemo } from './demos/GameRunnerDemo';
import { LiveCubeAppDemo } from './demos/LiveCubeAppDemo';
import { StudyAssistantDemo } from './demos/StudyAssistantDemo';
import { TechQuizDemo } from './demos/TechQuizDemo';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  initialTab?: 'overview' | 'interactive';
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, initialTab = 'overview', onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#080e1e] border border-cyan-500/25 rounded-2xl shadow-2xl p-5 sm:p-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar Navigation */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Header */}
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700/60 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Interactive Mode Toggle if available */}
        {project.hasPlayableDemo && (
          <div className="mt-6 flex items-center gap-2 p-1 bg-slate-900/80 border border-slate-800 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview & Architecture
            </button>
            <button
              onClick={() => setActiveTab('interactive')}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'interactive'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                  : 'text-cyan-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Live Demo
            </button>
          </div>
        )}

        {/* Main Content Area */}
        <div className="mt-6">
          {activeTab === 'interactive' && project.hasPlayableDemo ? (
            <div className="py-2">
              {project.demoType === 'game' && <GameRunnerDemo />}
              {project.demoType === 'cube' && <LiveCubeAppDemo />}
              {project.demoType === 'assistant' && <StudyAssistantDemo />}
              {project.demoType === 'quiz' && <TechQuizDemo />}
              {project.demoType === 'video_generator' && (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl group">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-72 sm:h-96 object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-cyan-500/80 flex items-center justify-center text-white shadow-lg shadow-cyan-500/40 cursor-pointer hover:scale-105 transition-transform">
                        <Play className="w-8 h-8 fill-white ml-1" />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-center text-slate-400">
                    Workflow Pipeline: Google AI Studio Prompt → Text Script → Audio Synthesis → Frame Generation → n8n Webhook
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {/* Hero Banner / Showcase Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-xl bg-slate-900 group">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080e1e] via-transparent to-transparent opacity-80" />
                
                {/* Floating badge inside banner */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700/60 font-mono text-cyan-300">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700/60 text-slate-300">
                    Status: <strong className="text-emerald-400">{project.status || 'Active'}</strong>
                  </span>
                </div>
              </div>

              {/* Grid: Features on left, Project Info Card on right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Left: Features Checklist */}
                <div className="md:col-span-7 space-y-4">
                  <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    Key Features
                  </h3>
                  
                  <div className="space-y-3">
                    {(project.features || [
                      'High performance, responsive layout across all device screens',
                      'Integrated state management and real-time updates',
                      'Modern visual aesthetic with accessible contrast',
                      'Optimized build with clean TypeScript code structure'
                    ]).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                    <h4 className="font-semibold text-slate-200 mb-1">Architecture & Implementation</h4>
                    <p>{project.fullDescription}</p>
                  </div>
                </div>

                {/* Right: Project Info Card (matching the screenshot) */}
                <div className="md:col-span-5 bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4">
                  <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
                    Project Info
                  </h3>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Status</span>
                      <span className="text-emerald-400 font-medium">{project.status || 'Completed'}</span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Tech Used</span>
                      <span className="text-slate-200 font-medium text-right max-w-[180px] truncate" title={project.techUsed}>
                        {project.techUsed || project.tags.join(', ')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Platforms</span>
                      <span className="text-slate-200 font-medium text-right">{project.platforms || 'Web / Cross-Platform'}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 space-y-2.5">
                    {project.hasPlayableDemo && (
                      <button
                        onClick={() => setActiveTab('interactive')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        Launch Live Demo
                      </button>
                    )}

                    {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/90 hover:bg-slate-700/90 text-cyan-300 hover:text-white rounded-xl text-xs font-semibold border border-cyan-500/30 transition-all"
                      >
                        <span>Open Live App ({project.id === '3d-cube-solver' ? 'cube-master-3d' : 'External'})</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700/60 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
