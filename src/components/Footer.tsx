import React from 'react';
import { Activity, Lock, ShieldCheck, HeartHandshake, FileText, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenBlueprint: () => void;
}

export default function Footer({ onOpenDemo, onOpenBlueprint }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#05070c] py-14 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* BRAND COLUMN */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-emerald-400 p-0.5 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
                <div className="w-full h-full bg-[#05070c] rounded-[10px] flex items-center justify-center">
                  <Activity className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="font-black text-white text-base">
                  KINEMATIC<span className="text-cyan-400">OPS</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold">
                  Powered by zapAI.io &times; Microsoft Dynamics 365
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The high-performance sports medicine ERP and ambient AI scribing platform. Eliminating clinical documentation burnout across collegiate, professional, and private orthopedic centers.
            </p>

            <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <Lock className="w-3.5 h-3.5" /> HIPAA Compliant
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> AES-256 Cloud Encryption
              </span>
            </div>
          </div>

          {/* PRODUCT & NAV */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider">Solution Modules</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#pipeline" className="hover:text-cyan-400 transition-colors">Patient-to-Pitch 5-Stage Visualizer</a></li>
              <li><a href="#ambient-scribe" className="hover:text-cyan-400 transition-colors">Ambient Voice Scribing Engine</a></li>
              <li><a href="#integrations" className="hover:text-cyan-400 transition-colors">VALD &amp; Wearable Telemetry Sync</a></li>
              <li><a href="#roi-calculator" className="hover:text-cyan-400 transition-colors">Clinic ROI &amp; Revenue Simulator</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing &amp; Managed Retainers</a></li>
            </ul>
          </div>

          {/* BLUEPRINT & LEGAL */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider">Architecture &amp; Strategy</div>
            <p className="text-xs text-slate-400">
              Access the complete commercial strategy, FHIR entity mappings, 3-week implementation sprint, and cold pitch kit.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={onOpenBlueprint}
                className="px-3.5 py-1.5 rounded-lg bg-[#0a0e18] hover:bg-[#12192a] border border-white/[0.08] hover:border-cyan-500/40 text-cyan-400 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Strategy Blueprint</span>
              </button>
              <button
                onClick={onOpenDemo}
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 hover:brightness-110 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.25)]"
              >
                Schedule Consultation
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} KinematicOps Inc. All rights reserved. Microsoft Dynamics 365, Dataverse, Power Platform, and Power BI are registered trademarks of Microsoft Corporation.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
