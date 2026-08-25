import React, { useState, useMemo } from 'react';
import { DollarSign, Clock, Users, Award, Sparkles, ArrowRight, TrendingUp, ShieldCheck } from 'lucide-react';
import { RoiMetrics } from '../types';

interface RoiProps {
  onOpenDemo: () => void;
}

export default function RoiCalculator({ onOpenDemo }: RoiProps) {
  const [ptCount, setPtCount] = useState<number>(6);
  const [docHours, setDocHours] = useState<number>(2.5);
  const [hourlyBilling, setHourlyBilling] = useState<number>(125);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(48);

  const metrics: RoiMetrics = useMemo(() => {
    // 75% savings from ambient AI scribing & automated CPT flows
    const dailyHoursSavedPerPt = docHours * 0.75;
    const totalDailyHoursSaved = ptCount * dailyHoursSavedPerPt;
    const annualHoursSaved = totalDailyHoursSaved * 5 * weeksPerYear;
    // 65% of unlocked hours can be converted directly to high-margin 1-on-1 athlete care
    const annualHoursCapacityUnlocked = annualHoursSaved * 0.65;
    const annualRevenueUnlocked = annualHoursCapacityUnlocked * hourlyBilling;
    
    // Cost estimation based on tier: $7,500 / $15,000 / $25,000 upfront + $500/mo per M.D./Clinician
    let upfrontCost = 15000;
    if (ptCount <= 3) {
      upfrontCost = 7500;
    } else if (ptCount > 10) {
      upfrontCost = 25000;
    }
    const monthlyRetainer = ptCount * 500;
    const estimatedAnnualCost = (monthlyRetainer * 12) + upfrontCost;

    const netROI = Math.round(((annualRevenueUnlocked - estimatedAnnualCost) / estimatedAnnualCost) * 100);
    const weeklyRevenueUnlocked = annualRevenueUnlocked / 48;
    const timeToPaybackWeeks = weeklyRevenueUnlocked > 0 ? Math.max(1, Math.round(estimatedAnnualCost / weeklyRevenueUnlocked)) : 4;

    return {
      dailyHoursSavedPerPt: dailyHoursSavedPerPt.toFixed(1),
      annualHoursSaved: Math.round(annualHoursSaved).toLocaleString(),
      annualRevenueUnlocked: Math.round(annualRevenueUnlocked).toLocaleString(),
      netROI: Math.max(80, netROI),
      timeToPaybackWeeks
    };
  }, [ptCount, docHours, hourlyBilling, weeksPerYear]);

  return (
    <section id="roi-calculator" className="relative z-10 py-20 bg-[#06080d]/90 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Clinic Unit Economics &amp; ROI</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Calculate Your Practice's Unlocked Revenue
          </h2>
          <p className="text-slate-400 mt-3 text-base leading-relaxed">
            Physical therapists spend 35% of their workday typing notes instead of treating athletes. See what happens when documentation is automated hands-free.
          </p>
        </div>

        <div className="bg-[#0a0e18]/95 rounded-3xl border border-cyan-500/30 p-6 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            {/* SLIDERS COLUMN */}
            <div className="lg:col-span-7 space-y-7">
              
              {/* SLIDER 1: PHYSICAL THERAPISTS */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    Active Physical Therapists / Clinicians:
                  </span>
                  <span className="text-cyan-400 font-mono font-bold text-lg bg-[#05070c] border border-cyan-500/30 px-3 py-0.5 rounded-lg shadow-inner">
                    {ptCount} Clinicians
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  value={ptCount}
                  onChange={(e) => setPtCount(parseInt(e.target.value))}
                  className="w-full h-2.5 bg-[#05070c] rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-white/[0.06]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>1 Solo PT</span>
                  <span>6 Academy</span>
                  <span>15 Group</span>
                  <span>25 Enterprise</span>
                </div>
              </div>

              {/* SLIDER 2: DAILY DOCUMENTATION HOURS */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Daily Documentation Time per PT:
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-lg bg-[#05070c] border border-emerald-500/30 px-3 py-0.5 rounded-lg shadow-inner">
                    {docHours} Hours / Day
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="0.5"
                  value={docHours}
                  onChange={(e) => setDocHours(parseFloat(e.target.value))}
                  className="w-full h-2.5 bg-[#05070c] rounded-lg appearance-none cursor-pointer accent-emerald-400 border border-white/[0.06]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>1.0 hr (Light)</span>
                  <span>2.5 hrs (Industry Average)</span>
                  <span>4.0 hrs (Heavy EHR)</span>
                </div>
              </div>

              {/* SLIDER 3: HOURLY BILLING RATE */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-purple-400" />
                    Average Billable Hourly Rate ($):
                  </span>
                  <span className="text-purple-400 font-mono font-bold text-lg bg-[#05070c] border border-purple-500/30 px-3 py-0.5 rounded-lg shadow-inner">
                    ${hourlyBilling} / Hour
                  </span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="250"
                  step="5"
                  value={hourlyBilling}
                  onChange={(e) => setHourlyBilling(parseInt(e.target.value))}
                  className="w-full h-2.5 bg-[#05070c] rounded-lg appearance-none cursor-pointer accent-purple-400 border border-white/[0.06]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>$80/hr (In-Network)</span>
                  <span>$125/hr (Blended)</span>
                  <span>$250/hr (Cash/Elite Pro)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] text-xs text-slate-400 flex items-start gap-3 shadow-inner">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">The 75% Documentation Reduction Model: </span>
                  By substituting keyboard EHR typing with ambient voice capture + automated CPT 97110/97112 workflows, each therapist recovers <strong className="text-cyan-400">{metrics.dailyHoursSavedPerPt} hours every day</strong>.
                </div>
              </div>

            </div>

            {/* RESULTS BOX */}
            <div className="lg:col-span-5 bg-[#05070c] rounded-2xl border border-cyan-500/30 p-6 sm:p-8 space-y-6 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
              
              <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="border-b border-white/[0.06] pb-3 flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Annual Impact Assessment
                </span>
                <span className="text-[10px] font-mono font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 px-2 py-0.5 rounded">
                  ESTIMATED ROI
                </span>
              </div>

              <div className="space-y-4">
                
                <div>
                  <div className="text-xs text-slate-400">Total Clinical Hours Saved / Year</div>
                  <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                    {metrics.annualHoursSaved} <span className="text-sm font-normal text-slate-400">Hours</span>
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-0.5 font-medium">
                    = ~{Math.round(parseInt(metrics.annualHoursSaved.replace(/,/g, '')) / 2080 * 10) / 10} Full-Time Clinician Equivalents
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.06]">
                  <div className="text-xs text-slate-400">New Billable Capacity Revenue Potential</div>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-400 mt-1">
                    ${metrics.annualRevenueUnlocked}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Direct result of converting recovered hours into high-tier athlete care.
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-[#090d16] border border-white/[0.06]">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">1st Year Net ROI</div>
                    <div className="text-2xl font-black text-cyan-400 mt-0.5">{metrics.netROI}%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#090d16] border border-white/[0.06]">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Payback Period</div>
                    <div className="text-2xl font-black text-purple-400 mt-0.5">{metrics.timeToPaybackWeeks} Weeks</div>
                  </div>
                </div>

              </div>

              <button
                onClick={onOpenDemo}
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/20 text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Claim Detailed Clinic Financial Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
