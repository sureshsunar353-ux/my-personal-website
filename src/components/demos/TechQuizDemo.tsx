import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw, HelpCircle } from 'lucide-react';
import { TECH_QUIZ_QUESTIONS } from '../../data/portfolioData';

export const TechQuizDemo: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = TECH_QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === currentQ.correctAnswer) {
      setScore((s) => s + 20);
    }
  };

  const handleNext = () => {
    if (currentIdx < TECH_QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((c) => c + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto bg-slate-900/90 rounded-2xl border border-cyan-500/30 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-semibold text-white">GCES Inter-School Tech Quiz Prep</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <span>Q {currentIdx + 1}/{TECH_QUIZ_QUESTIONS.length}</span>
          <span>·</span>
          <span>Score: {score} pts</span>
        </div>
      </div>

      {!quizFinished ? (
        <div className="p-5">
          {/* Question */}
          <h4 className="text-base font-semibold text-white mb-4 leading-snug">
            {currentQ.question}
          </h4>

          {/* Options */}
          <div className="space-y-2.5 mb-4">
            {currentQ.options.map((opt, i) => {
              let optStyle = 'bg-slate-800/80 border-slate-700/60 text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800';
              if (isAnswered) {
                if (i === currentQ.correctAnswer) {
                  optStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                } else if (i === selectedOption) {
                  optStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                } else {
                  optStyle = 'bg-slate-900/50 border-slate-800 text-slate-500 opacity-60';
                }
              }

              return (
                <button
                  key={i}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(i)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all text-left ${optStyle}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-slate-900/80 flex items-center justify-center font-mono text-xs border border-slate-700/80 text-cyan-400">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswered && i === currentQ.correctAnswer && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && i === selectedOption && i !== currentQ.correctAnswer && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation if answered */}
          {isAnswered && (
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 mb-4 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 font-semibold text-cyan-400 mb-1">
                <HelpCircle className="w-3.5 h-3.5" />
                Explanation:
              </div>
              <p className="leading-relaxed text-slate-400">{currentQ.explanation}</p>
            </div>
          )}

          {/* Next button */}
          {isAnswered && (
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white rounded-lg text-xs font-semibold transition-opacity"
              >
                <span>{currentIdx < TECH_QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Result Screen */
        <div className="p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 mx-auto flex items-center justify-center mb-3">
            <Award className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-white mb-1">Quiz Completed!</h4>
          <p className="text-sm text-slate-400 mb-4">
            You scored <strong className="text-cyan-400 font-mono text-base">{score} / 100</strong> points
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 max-w-sm mx-auto mb-5 text-xs text-slate-300">
            {score >= 80 ? '🎉 Outstanding performance! Ready for GCES 2026 finals!' : '👍 Good effort! Review the computer architecture and modern AI concepts to score 100%.'}
          </div>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};
