import React, { useState } from 'react';
import { Bot, Sparkles, Send, BookOpen, Lightbulb, Check } from 'lucide-react';

interface QAResponse {
  question: string;
  answer: string;
  category: string;
  formula?: string;
}

const PRESET_TOPICS: QAResponse[] = [
  {
    category: 'Physics',
    question: "Explain Ohm's Law and its practical significance",
    formula: "V = I × R (Voltage = Current × Resistance)",
    answer: "Ohm's Law states that the current passing through a conductor between two points is directly proportional to the voltage across the two points, provided the temperature remains constant.\n\n• V: Voltage (measured in Volts, V)\n• I: Current (measured in Amperes, A)\n• R: Resistance (measured in Ohms, Ω)\n\nIn Suresh's Arduino Smart Home project, Ohm's law calculates the required current-limiting resistors for LEDs and microcontroller pins to prevent board damage!"
  },
  {
    category: 'Computer Science',
    question: "What is the difference between synchronous and asynchronous code?",
    answer: "In synchronous programming, operations execute sequentially: each task must finish before the next begins, which can block user interfaces during heavy operations.\n\nIn asynchronous programming (e.g. JavaScript Promises & async/await), tasks run in the background (like API calls or sensor polling), letting the UI stay fluid and non-blocking while waiting for results."
  },
  {
    category: 'Mathematics',
    question: "Explain Binary Search and its time complexity",
    formula: "Time Complexity: O(log n)",
    answer: "Binary Search is an efficient divide-and-conquer algorithm for finding an element in a sorted list.\n\n1. Check the middle item.\n2. If key matches middle, target found.\n3. If key is smaller, search the left half; if greater, search the right half.\n4. Repeat until found or interval is empty. Much faster than O(n) linear search!"
  }
];

export const StudyAssistantDemo: React.FC = () => {
  const [activeQA, setActiveQA] = useState<QAResponse>(PRESET_TOPICS[0]);
  const [customInput, setCustomInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'assistant'; text: string; formula?: string }[]>([
    {
      role: 'assistant',
      text: "👋 Hi! I'm Suresh's AI Study Assistant demo. Choose a topic below or ask any STEM / programming doubt!",
    },
    {
      role: 'assistant',
      text: PRESET_TOPICS[0].answer,
      formula: PRESET_TOPICS[0].formula
    }
  ]);

  const handleSelectPreset = (topic: QAResponse) => {
    setActiveQA(topic);
    setIsTyping(true);
    setChatLog((prev) => [
      ...prev,
      { role: 'user', text: topic.question },
    ]);

    setTimeout(() => {
      setChatLog((prev) => [
        ...prev,
        { role: 'assistant', text: topic.answer, formula: topic.formula }
      ]);
      setIsTyping(false);
    }, 400);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    const userText = customInput;
    setCustomInput('');
    setChatLog((prev) => [...prev, { role: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      let reply = `Great question regarding "${userText}"! Here is a concise breakdown:\n\n1. Conceptual Core: Break down the problem into smaller axiomatic steps.\n2. Application: Apply relevant formulas or architectural patterns.\n3. Practice: Test edge cases and verify results with automated tests.`;
      
      if (userText.toLowerCase().includes('arduino')) {
        reply = "In Arduino development, remember to initialize pin modes inside setup() and keep the loop() routine non-blocking by using millis() instead of heavy delay() calls.";
      } else if (userText.toLowerCase().includes('react')) {
        reply = "In React 19, functional components with hooks manage state cleanly. Use useEffect sparingly and derive values directly during render where possible.";
      }

      setChatLog((prev) => [
        ...prev,
        { role: 'assistant', text: reply }
      ]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto bg-slate-900/90 rounded-2xl border border-cyan-500/30 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-white">AI Study Assistant</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <span className="text-[11px] text-slate-400">Trained for STEM & Programming doubts</span>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          <Sparkles className="w-3 h-3" />
          <span>Interactive</span>
        </div>
      </div>

      {/* Preset question pills */}
      <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-slate-400 shrink-0 flex items-center gap-1">
          <Lightbulb className="w-3 h-3 text-amber-400" /> Prompts:
        </span>
        {PRESET_TOPICS.map((t, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectPreset(t)}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md border border-slate-700/60 transition-colors shrink-0 text-left"
          >
            {t.category}: {t.question.substring(0, 22)}...
          </button>
        ))}
      </div>

      {/* Chat scroll view */}
      <div className="p-4 space-y-3 max-h-72 overflow-y-auto bg-[#070d1a]/50 text-xs">
        {chatLog.map((msg, i) => (
          <div
            key={i}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800/80 text-slate-200 border border-slate-700/50 rounded-tl-none'
              }`}
            >
              {msg.text}
              {msg.formula && (
                <div className="mt-2 p-2 rounded bg-slate-950 font-mono text-cyan-300 border border-slate-800 text-[11px]">
                  📌 Formula: {msg.formula}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-1.5 text-slate-400 text-xs py-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
            <span className="ml-1 text-[11px]">AI is generating explanation...</span>
          </div>
        )}
      </div>

      {/* Input bar */}
      <form onSubmit={handleCustomSubmit} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Ask a question (e.g. How does an Arduino read sensor data?)..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
        />
        <button
          type="submit"
          className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white rounded-lg transition-opacity"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
