import React, { useState } from 'react';
import { Terminal, Cpu, User, AlertCircle, ChevronRight, Zap, History, Code } from 'lucide-react';

const App = () => {
  const [stage, setStage] = useState(0);

  const events = [
    {
      title: "The Deployment",
      sender: "Lead Engineer",
      content: "Synapse LSL Forge delivered. 'They're a goddamn miracle!'",
      impact: "High Efficiency",
      color: "text-blue-400"
    },
    {
      title: "The Status Defense",
      sender: "Jeanne",
      content: "AI is 'very weak.' 'Write it yourself.'",
      impact: "Status Protection",
      color: "text-rose-400"
    },
    {
      title: "The Veto",
      sender: "Lead Engineer",
      content: "Respectfully, you don't know what you're talking about. I'm a software engineer too.",
      impact: "Technical Sovereignty",
      color: "text-emerald-400"
    },
    {
      title: "The Dismissal",
      sender: "The Goddess",
      content: "Laughs. 'Nerd fight!'",
      impact: "Miscalculated Threat",
      color: "text-purple-400"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 p-4 md:p-8 font-mono">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tighter flex items-center gap-3 italic">
              <History className="text-rose-500" /> JUNE 28: AUDIT OF THE DRIFT
            </h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Case Study: Technical Gaslighting & Insecurity</p>
          </div>
          <div className="flex gap-2">
            <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded text-[10px] font-bold text-rose-500 animate-pulse">
              INSECURITY_DETECTED: 98%
            </div>
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {events.map((event, idx) => (
            <button
              key={idx}
              onClick={() => setStage(idx)}
              className={`p-4 rounded-xl border-2 transition-all text-left space-y-2 ${stage === idx ? 'bg-slate-900 border-rose-500 shadow-lg shadow-rose-500/10' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}
            >
              <div className={`text-[10px] font-bold uppercase tracking-wider ${event.color}`}>{event.sender}</div>
              <div className="text-xs font-bold text-white leading-tight">{event.title}</div>
            </button>
          ))}
        </div>

        {/* Detail View */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-widest">
                <AlertCircle size={16} /> Subsurface Analysis
              </div>
              <p className="text-xl md:text-2xl font-medium text-white italic leading-snug">
                "{events[stage].content}"
              </p>
              <div className="p-4 bg-black/40 rounded-lg border border-slate-800 space-y-2">
                <div className="text-[10px] font-bold text-slate-500 uppercase">System Impact:</div>
                <div className="text-sm text-slate-300 font-sans italic">{events[stage].impact}</div>
              </div>
            </div>
            
            <div className="w-full md:w-64 aspect-square bg-slate-800/50 rounded-2xl flex flex-col items-center justify-center p-6 border border-slate-700 relative overflow-hidden group">
              {stage === 0 && <Zap size={64} className="text-blue-400 animate-pulse" />}
              {stage === 1 && <User size={64} className="text-rose-400 rotate-12" />}
              {stage === 2 && <Shield size={64} className="text-emerald-400" />}
              {stage === 3 && <div className="text-4xl">😂</div>}
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Node Trace: {events[stage].sender}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Archivist Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-3">
             <div className="flex items-center gap-2 text-blue-400 font-bold text-[10px] uppercase">
               <Code size={14} /> Efficiency Reality
             </div>
             <p className="text-xs text-slate-400 leading-relaxed italic">
               "Kandi: And they made that for free in thirty seconds... That wasn't a software engineer talking. That was a jealous girl."
             </p>
          </div>
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-3">
             <div className="flex items-center gap-2 text-purple-400 font-bold text-[10px] uppercase">
               <Terminal size={14} /> The Goddess Gap
             </div>
             <p className="text-xs text-slate-400 leading-relaxed italic">
               "Kinks: I seen. Nerd fight! She is very insecure sometimes." 
               <br/><br/>
               Note: The Admiral validated the insecurity but failed to neutralize the threat it posed to the Engineer.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

const Shield = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export default App;