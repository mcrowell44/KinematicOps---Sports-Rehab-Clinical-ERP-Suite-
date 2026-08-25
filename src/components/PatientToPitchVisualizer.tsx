import React, { useState } from 'react';
import { 
  Activity, ArrowRight, CheckCircle2, ChevronRight, Database, 
  Dumbbell, Shield, Sparkles, Zap, FileText, Check, AlertTriangle
} from 'lucide-react';
import { pipelineStagesData } from '../data/clinicalData';
import { PipelineStage } from '../types';

interface PipelineProps {
  onOpenDemo: () => void;
}

export default function PatientToPitchVisualizer({ onOpenDemo }: PipelineProps) {
  const [activeStageId, setActiveStageId] = useState<number>(2); // Default to Phase 3: Dynamic Load
  const [showDataverseModal, setShowDataverseModal] = useState<boolean>(false);

  const activeStage: PipelineStage = pipelineStagesData[activeStageId];

  return (
    <section id="pipeline" className="relative z-10 py-20 bg-[#06080d]/90 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Zap className="w-3.5 h-3.5" />
            <span>Standardized Rehabilitation Protocols</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The 5-Stage "Patient-to-Pitch" Pipeline
          </h2>
          <p className="text-slate-400 mt-3 text-base leading-relaxed">
            Eliminate subjective guesswork. Unify acute clinical evaluations, wearable telemetry, and objective return-to-play criteria within Microsoft Dynamics 365.
          </p>
        </div>

        {/* 5-STAGE PROGRESSION STEPPER */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-10">
          {pipelineStagesData.map((stg) => {
            const isActive = activeStageId === stg.id;
            const isCompleted = activeStageId > stg.id;

            return (
              <button
                key={stg.id}
                onClick={() => setActiveStageId(stg.id)}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between min-h-[130px] cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-[#0e1626] via-[#09101d] to-[#070b14] border-cyan-500 shadow-[0_10px_30px_rgba(6,182,212,0.2)] ring-1 ring-cyan-400/60'
                    : isCompleted
                    ? 'bg-[#090d16]/90 border-emerald-500/30 hover:border-emerald-500/60 text-slate-300'
                    : 'bg-[#080b12]/60 border-white/[0.06] hover:border-white/[0.12] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                    isActive ? 'text-cyan-400' : isCompleted ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    Phase {stg.phaseNumber}
                  </span>
                  {isCompleted ? (
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] border border-emerald-500/30">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  ) : (
                    <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-cyan-400 animate-ping' : 'bg-slate-700'}`} />
                  )}
                </div>

                <div>
                  <div className={`font-bold text-sm leading-tight mt-2 ${isActive ? 'text-white' : 'text-slate-200'}`}>
                    {stg.title.split(':')[1]}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 truncate">
                    {stg.subtitle}
                  </div>
                </div>

                {/* Progress bar at bottom of card */}
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-3 overflow-hidden border border-white/[0.04]">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      isActive ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 w-3/4' : isCompleted ? 'bg-emerald-500 w-full' : 'w-1/4 bg-slate-700'
                    }`} 
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE STAGE DEEP-DIVE CARD */}
        <div className="bg-[#0a0e18]/95 rounded-3xl border border-cyan-500/30 p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* LEFT COLUMN: PROTOCOL SPECS & DATAVERSE INTEGRATION */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono">
                  {activeStage.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#05070c] border border-white/[0.08] text-emerald-400 text-xs font-semibold">
                  RTP Readiness Score: {activeStage.rtpScore}/100
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  {activeStage.subtitle}
                </h3>
                <p className="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed">
                  {activeStage.focus}
                </p>
              </div>

              {/* METRIC PILLS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">VALD Force Deficit</div>
                  <div className="text-base font-black text-cyan-400 mt-0.5">{activeStage.forceDecksDeficit}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Target Knee Flexion</div>
                  <div className="text-base font-black text-emerald-400 mt-0.5">{activeStage.romFlexion}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Wearable GPS Target</div>
                  <div className="text-base font-black text-purple-400 mt-0.5 truncate">{activeStage.wearableMetric}</div>
                </div>
              </div>

              {/* INTEGRATION HIGHLIGHTS */}
              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] flex items-start gap-3">
                  <Database className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-slate-200">Microsoft Dataverse Entity Mapping: </span>
                    <span className="text-slate-400">{activeStage.dynamicsSync}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-slate-200">zapAI.io Ambient Automation: </span>
                    <span className="text-slate-400">{activeStage.aiStatus}</span>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/20 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Deploy 5-Stage Protocol in Your Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-xs text-slate-500 font-mono">
                  FHIR Schema: {activeStage.fhirResource}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: INTERACTIVE CLINICAL TELEMETRY DASHBOARD */}
            <div className="lg:col-span-5 bg-[#05070c] rounded-2xl border border-white/[0.08] p-6 shadow-inner space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-slate-200">POWER BI ATHLETE READINESS HUB</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/80 border border-cyan-800/80 text-cyan-300">
                  LIVE TELEMETRY
                </span>
              </div>

              {/* READINESS GAUGE */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Return-to-Pitch (RTP) Index Score:</span>
                  <span className="text-emerald-400 font-mono font-bold">{activeStage.rtpScore} / 100 PTS</span>
                </div>
                <div className="w-full h-3.5 bg-[#080b12] rounded-full border border-white/[0.08] p-0.5 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                    style={{ width: `${activeStage.rtpScore}%` }}
                  />
                </div>
              </div>

              {/* SIMULATED FORCE PLATE ASYMMETRY COMPARISON */}
              <div className="p-4 rounded-xl bg-[#090d16] border border-white/[0.06] space-y-3">
                <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>VALD ForceDecks Bilateral Peak Force</span>
                  <span className="text-[11px] font-mono text-cyan-400">{activeStage.forceDecksDeficit}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Involved Limb (Right Quad)</span>
                      <span className="text-slate-200 font-mono">1,840 N</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-white/[0.04]">
                      <div 
                        className="h-full bg-cyan-400 rounded-full"
                        style={{ width: `${Math.max(40, 100 - parseInt(activeStage.forceDecksDeficit))}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Uninvolved Baseline Limb (Left Quad)</span>
                      <span className="text-slate-200 font-mono">2,010 N</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-white/[0.04]">
                      <div className="h-full bg-emerald-400 rounded-full w-[95%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* AUTOMATION TRIGGER STATUS */}
              <div className="p-3.5 rounded-xl bg-[#080c14] border border-white/[0.06] text-[11px] space-y-1">
                <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Power Automate Clearance Automation Active</span>
                </div>
                <p className="text-slate-500 leading-tight">
                  Upon PT voice authorization, clearance digest will push to Orthopedic Surgeon portal and Head Strength Coach via Microsoft Teams.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
