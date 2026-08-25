import React from 'react';
import { ArrowRight, Play, Sparkles, Activity, Clock, ShieldCheck, Dumbbell, Stethoscope, ChevronRight } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenBlueprint: () => void;
}

export default function HeroSection({ onOpenDemo, onOpenBlueprint }: HeroProps) {
  return (
    <section className="relative z-10 pt-10 pb-20 md:pt-20 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        
        {/* PARTNER PILL */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d121c]/90 border border-cyan-500/30 text-xs sm:text-sm text-slate-300 shadow-[0_0_25px_rgba(6,182,212,0.15)] backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-cyan-400 font-bold">Microsoft Dynamics 365 + Power Platform</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-300">Sports Medicine ERP</span>
        </div>

        {/* HERO TITLE */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]">
          Automate Your <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
            Patient-to-Pitch
          </span> Rehab Pipeline
        </h1>

        {/* SUBTITLE */}
        <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Eliminate 2.5 hours of daily PT documentation overhead. KinematicOps combines <strong className="text-slate-100 font-semibold">zapAI.io ambient voice scribing</strong> with enterprise <strong className="text-slate-100 font-semibold">Microsoft Dynamics 365</strong> to power high-performance physical therapy practices and athletic rehab centers.
        </p>

        {/* HERO CTAS */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 hover:brightness-110 transition-all shadow-[0_0_30px_rgba(6,182,212,0.35)] flex items-center justify-center gap-3 text-sm sm:text-base cursor-pointer"
          >
            <span>Schedule 10-Minute Walkthrough</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <a
            href="#ambient-scribe"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-200 bg-[#0d121d] hover:bg-[#141b2b] border border-white/[0.08] hover:border-cyan-500/40 transition-all flex items-center justify-center gap-2 text-sm sm:text-base shadow-sm"
          >
            <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            <span>Test Ambient Voice Scribe Demo</span>
          </a>
        </div>

        {/* 4 PROMINENT VALUE METRICS */}
        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-white/[0.08] text-left">
          <div className="p-4 rounded-2xl bg-[#090d16]/90 border border-white/[0.08] hover:border-cyan-500/30 transition-all shadow-lg backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-cyan-400">75% Less</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">PT Daily Documentation Time</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090d16]/90 border border-white/[0.08] hover:border-emerald-500/30 transition-all shadow-lg backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">3 Weeks</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">Turn-key Clinic Go-Live Sprint</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090d16]/90 border border-white/[0.08] hover:border-blue-500/30 transition-all shadow-lg backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-blue-400">$0 Cost</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">Ongoing Staff Training Guarantee</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090d16]/90 border border-white/[0.08] hover:border-purple-500/30 transition-all shadow-lg backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-purple-400">100% HIPAA</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">Microsoft Cloud AES-256</div>
          </div>
        </div>

      </div>
    </section>
  );
}
