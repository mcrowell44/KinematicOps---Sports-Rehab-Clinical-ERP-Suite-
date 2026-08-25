import React, { useState } from 'react';
import { Check, Sparkles, Shield, ArrowRight, Star, HeartHandshake, Zap } from 'lucide-react';

interface PricingProps {
  onOpenDemo: (selectedTier?: string) => void;
}

export default function PricingSection({ onOpenDemo }: PricingProps) {
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);

  return (
    <section id="pricing" className="relative z-10 py-20 bg-[#06080d]/90 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-xs font-bold text-purple-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Productized Implementation + Managed Retainer</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Transparent, Predictable Investment
          </h2>
          <p className="text-slate-400 mt-3 text-base leading-relaxed">
            No unpredictable hourly consulting bills. Turn-key 3-week deployment backed by our signature <strong className="text-emerald-400">$0 Ongoing Staff Training Guarantee</strong> so your team never reverts to spreadsheets.
          </p>

          {/* BILLING TOGGLE */}
          <div className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#05070c] border border-white/[0.08] shadow-xl">
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                annualBilling
                  ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Annual Retainer (Save 15%)
            </button>
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                !annualBilling
                  ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Monthly Retainer
            </button>
          </div>
        </div>

        {/* 3 PRICING TIERS */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          
          {/* TIER 1: STARTER CLINIC */}
          <div className="bg-[#0a0e18]/90 rounded-3xl border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-all shadow-xl backdrop-blur-xl">
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  Private Boutique Practice
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">Starter Clinic</h3>
                <p className="text-xs text-slate-400 mt-1">Ideal for 1–3 Physical Therapists</p>
              </div>

              <div className="py-4 border-y border-white/[0.06] space-y-1">
                <div className="text-xs text-slate-400">Upfront 3-Week Implementation</div>
                <div className="text-3xl font-black text-white">$7,500</div>
                <div className="text-xs text-cyan-400 font-semibold pt-1">
                  + ${annualBilling ? '425' : '500'} / month per M.D.
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Core <strong>zapAI.io</strong> ambient voice engine</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Power Platform baseline patient routing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Automated CPT 97110/97112 billing trigger flows</span>
                </li>
                <li className="flex items-start gap-2.5 font-semibold text-emerald-400">
                  <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>$0 Ongoing Staff Training Guarantee</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Async staff onboarding portal &amp; video library</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenDemo('Starter Clinic ($7,500 + $500/mo per M.D.)')}
              className="mt-8 w-full py-3.5 rounded-xl font-bold bg-[#05070c] hover:bg-[#111827] text-slate-200 text-xs transition-all border border-white/[0.08] hover:border-cyan-500/40 cursor-pointer shadow-sm"
            >
              Select Starter Clinic
            </button>
          </div>

          {/* TIER 2: PERFORMANCE ACADEMY (FEATURED) */}
          <div className="bg-gradient-to-b from-[#0f172a] via-[#09101e] to-[#060a13] rounded-3xl border-2 border-cyan-400 p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(6,182,212,0.25)] relative scale-105 z-10 backdrop-blur-xl">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5">
              <Star className="w-3 h-3 fill-slate-950" />
              <span>RECOMMENDED FOR SPORTS REHAB</span>
            </div>

            <div className="space-y-6 pt-2">
              <div>
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  High-Performance Training Centers
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">Performance Academy</h3>
                <p className="text-xs text-slate-400 mt-1">Designed for 4–10 Physical Therapists &amp; MDs</p>
              </div>

              <div className="py-4 border-y border-white/[0.08] space-y-1">
                <div className="text-xs text-slate-400">Upfront 3-Week Implementation</div>
                <div className="text-3xl sm:text-4xl font-black text-white">$15,000</div>
                <div className="text-xs text-cyan-400 font-semibold pt-1">
                  + ${annualBilling ? '425' : '500'} / month per M.D.
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Full Microsoft Dynamics 365 + zapAI.io integration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Custom 5-stage "Patient-to-Pitch" protocols</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>VALD ForceDecks &amp; Wearable Telemetry Sync</span>
                </li>
                <li className="flex items-start gap-2.5 font-bold text-emerald-400">
                  <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>$0 Bi-Weekly Live Staff Onboarding &amp; Coaching</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Dedicated Solution Architect &amp; 4-hour SLA response</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Power BI Mobile dashboards for MDs and Athletic Directors</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenDemo('Performance Academy ($15,000 + $500/mo per M.D.)')}
              className="mt-8 w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 text-xs sm:text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Schedule Performance Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* TIER 3: ELITE PRO / ENTERPRISE */}
          <div className="bg-[#0a0e18]/90 rounded-3xl border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between hover:border-purple-500/40 transition-all shadow-xl backdrop-blur-xl">
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-mono font-bold text-purple-400 uppercase tracking-wider">
                  Pro Franchises &amp; Multi-Location
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">Elite Pro / Enterprise</h3>
                <p className="text-xs text-slate-400 mt-1">10+ Clinicians or Multi-Location Practice</p>
              </div>

              <div className="py-4 border-y border-white/[0.06] space-y-1">
                <div className="text-xs text-slate-400">Upfront 3-Week Implementation</div>
                <div className="text-3xl font-black text-white">$25,000</div>
                <div className="text-xs text-cyan-400 font-semibold pt-1">
                  + ${annualBilling ? '425' : '500'} / month per M.D.
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Custom EHR / FHIR &amp; Epic/Cerner API pipelines</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Catapult &amp; STATSports Live Ingestion engine</span>
                </li>
                <li className="flex items-start gap-2.5 font-semibold text-emerald-400">
                  <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Unlimited 1-on-1 Staff Coaching &amp; Training ($0)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Dedicated Lead Solution Architect &amp; Custom Power Apps</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Custom SOC2 &amp; Business Associate Agreements (BAA)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenDemo('Elite Pro / Enterprise ($25,000 + $500/mo per M.D.)')}
              className="mt-8 w-full py-3.5 rounded-xl font-bold bg-[#05070c] hover:bg-[#111827] text-slate-200 text-xs transition-all border border-white/[0.08] hover:border-purple-500/40 cursor-pointer shadow-sm"
            >
              Contact Enterprise Lead
            </button>
          </div>

        </div>

        {/* 3-WEEK IMPLEMENTATION TIMELINE MINI-CARD */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#080b12]/90 border border-white/[0.08] grid md:grid-cols-3 gap-6 text-xs backdrop-blur-xl">
          <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-white/[0.06] pb-4 md:pb-0 md:pr-6">
            <span className="text-cyan-400 font-bold font-mono">WEEK 1: ARCHITECTURE</span>
            <div className="font-bold text-white text-sm">Dataverse Ingestion &amp; EHR Audit</div>
            <p className="text-slate-400">Map custom entities, return-to-play stages, and establish AES-256 encryption.</p>
          </div>

          <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-white/[0.06] pb-4 md:pb-0 md:pr-6">
            <span className="text-emerald-400 font-bold font-mono">WEEK 2: WORKFLOW AUTOMATION</span>
            <div className="font-bold text-white text-sm">Ambient Voice &amp; Power Automate</div>
            <p className="text-slate-400">Configure ambient SOAP algorithms, automated CPT triggers, and Power BI dashboards.</p>
          </div>

          <div className="space-y-1.5">
            <span className="text-purple-400 font-bold font-mono">WEEK 3: GO-LIVE &amp; ONBOARDING</span>
            <div className="font-bold text-white text-sm">Staff Tablet Coaching &amp; Clearance</div>
            <p className="text-slate-400">Interactive clinician walkthroughs, parallel charting, and 100% staff adoption sign-off.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
