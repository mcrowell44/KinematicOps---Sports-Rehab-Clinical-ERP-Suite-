import React from 'react';
import { Activity, Sparkles, Calendar, FileText, Palette } from 'lucide-react';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenBlueprint: () => void;
}

export default function Navbar({ onOpenDemo, onOpenBlueprint }: NavbarProps) {
  return (
    <>
      {/* TOP ANNOUNCEMENT TICKER */}
      <div className="relative z-30 bg-gradient-to-r from-cyan-950/70 via-[#05080e] to-emerald-950/70 border-b border-white/[0.06] px-4 py-2 text-center text-xs font-medium text-slate-300 flex items-center justify-center gap-2 backdrop-blur-md">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 font-semibold text-[11px] border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.2)]">
          <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" /> Official Microsoft Partner
        </span>
        <span className="text-slate-300">KinematicOps &times; <strong className="text-white">zapAI.io</strong> Ambient Voice Scribing for Sports Rehab</span>
        <span className="hidden md:inline-block text-slate-600">•</span>
        <span className="hidden md:inline-block text-emerald-400 font-semibold">$0 Ongoing Staff Training Guarantee</span>
      </div>

      {/* STICKY MAIN HEADER */}
      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#050608]/85 border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* LOGO */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform duration-300 border border-cyan-500/40 bg-[#060b17] flex items-center justify-center p-0.5">
              <img src="/favicon.svg" alt="KinematicOps Logo" className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg tracking-tight text-white">
                  KINEMATIC<span className="text-cyan-400">OPS</span>
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 shadow-inner">
                  REHAB ERP
                </span>
              </div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <span>Powered by</span>
                <span className="text-emerald-400 font-semibold">zapAI.io</span>
              </div>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#pipeline" className="hover:text-cyan-400 transition-colors">Patient-to-Pitch</a>
            <a href="#ambient-scribe" className="hover:text-cyan-400 transition-colors">Ambient Voice Scribe</a>
            <a href="#copilot-dataverse-studio" className="hover:text-cyan-400 text-cyan-300 font-semibold flex items-center gap-1 transition-colors">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Data &amp; Copilot</span>
            </a>
            <a href="#integrations" className="hover:text-cyan-400 transition-colors">Wearables</a>
            <a href="#roi-calculator" className="hover:text-cyan-400 transition-colors">ROI</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
            <a href="#brand-studio" className="hover:text-cyan-400 transition-colors">Brand</a>
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenBlueprint}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 bg-[#0d121d] hover:bg-[#131b2b] border border-white/[0.08] hover:border-cyan-500/40 transition-all shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Blueprint Doc</span>
            </button>

            <button
              onClick={onOpenDemo}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book 10-Min Demo</span>
            </button>
          </div>

        </div>
      </header>
    </>
  );
}
