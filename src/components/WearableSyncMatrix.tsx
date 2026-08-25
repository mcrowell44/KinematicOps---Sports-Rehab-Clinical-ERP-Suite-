import React, { useState } from 'react';
import { 
  Activity, Dumbbell, Database, BarChart3, Radio, RefreshCw, 
  CheckCircle2, ArrowRight, ShieldAlert, Cpu, Heart, Zap, Layers
} from 'lucide-react';

export default function WearableSyncMatrix() {
  const [activeTab, setActiveTab] = useState<'vald' | 'catapult' | 'statsports' | 'biometrics'>('vald');
  const [syncing, setSyncing] = useState<boolean>(false);

  const handleSimulateSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 1200);
  };

  return (
    <section id="integrations" className="relative z-10 py-20 bg-[#06080d]/90 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-500/30 text-xs font-bold text-blue-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Multi-Device Telemetry Ingestion</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Connect Every Force Plate &amp; Wearable GPS
          </h2>
          <p className="text-slate-400 mt-3 text-base leading-relaxed">
            Stop switching between 6 different proprietary software tools. KinematicOps aggregates force asymmetry, velocity zones, and biometric recovery into Microsoft Dataverse.
          </p>
        </div>

        {/* INTEGRATION GRID & LIVE DATA DEMO */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: INTEGRATION DEVICE SELECTOR */}
          <div className="lg:col-span-4 space-y-3">
            
            <button
              onClick={() => setActiveTab('vald')}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-4 cursor-pointer ${
                activeTab === 'vald'
                  ? 'bg-[#0d1627] border-cyan-400 shadow-[0_10px_25px_rgba(6,182,212,0.18)] ring-1 ring-cyan-400/50'
                  : 'bg-[#080b12]/80 border-white/[0.06] hover:border-white/[0.12] text-slate-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/25 shadow-inner">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">VALD Performance</h4>
                  <span className="text-[10px] font-mono text-emerald-400">SYNC ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">ForceDecks, NordBord, ForceFrame, SmartSpeed</p>
                <div className="text-[11px] text-cyan-400 font-mono mt-1.5">&gt; 1000Hz Force Symmetry API</div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('catapult')}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-4 cursor-pointer ${
                activeTab === 'catapult'
                  ? 'bg-[#0d1627] border-cyan-400 shadow-[0_10px_25px_rgba(6,182,212,0.18)] ring-1 ring-cyan-400/50'
                  : 'bg-[#080b12]/80 border-white/[0.06] hover:border-white/[0.12] text-slate-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/25 shadow-inner">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">Catapult Vector GPS</h4>
                  <span className="text-[10px] font-mono text-emerald-400">SYNC ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">PlayerLoad, High-Speed Running (HSR), Accel/Decels</p>
                <div className="text-[11px] text-emerald-400 font-mono mt-1.5">&gt; Real-Time Pitch Telemetry</div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('statsports')}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-4 cursor-pointer ${
                activeTab === 'statsports'
                  ? 'bg-[#0d1627] border-cyan-400 shadow-[0_10px_25px_rgba(6,182,212,0.18)] ring-1 ring-cyan-400/50'
                  : 'bg-[#080b12]/80 border-white/[0.06] hover:border-white/[0.12] text-slate-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/25 shadow-inner">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">STATSports APEX</h4>
                  <span className="text-[10px] font-mono text-emerald-400">SYNC ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Metabolic Power, High Metabolic Load Distance (HMLD)</p>
                <div className="text-[11px] text-purple-400 font-mono mt-1.5">&gt; FIFA Quality Pro Certified</div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('biometrics')}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-4 cursor-pointer ${
                activeTab === 'biometrics'
                  ? 'bg-[#0d1627] border-cyan-400 shadow-[0_10px_25px_rgba(6,182,212,0.18)] ring-1 ring-cyan-400/50'
                  : 'bg-[#080b12]/80 border-white/[0.06] hover:border-white/[0.12] text-slate-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/25 shadow-inner">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">Whoop &amp; Oura Ring</h4>
                  <span className="text-[10px] font-mono text-emerald-400">SYNC ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Autonomic Recovery, HRV, Deep Sleep Architecture</p>
                <div className="text-[11px] text-blue-400 font-mono mt-1.5">&gt; Systemic Recovery Index</div>
              </div>
            </button>

          </div>

          {/* RIGHT: LIVE TELEMETRY STREAM SIMULATION */}
          <div className="lg:col-span-8 bg-[#0a0e18]/95 rounded-3xl border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-xs font-bold text-white uppercase">
                    Dataverse Live Pipeline Stream ({activeTab.toUpperCase()})
                  </span>
                </div>
                <button
                  onClick={handleSimulateSync}
                  className="px-3 py-1.5 rounded-lg bg-[#05070c] hover:bg-[#0e1422] border border-white/[0.08] text-slate-300 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${syncing ? 'animate-spin' : ''}`} />
                  <span>{syncing ? 'Ingesting Payload...' : 'Trigger API Poll'}</span>
                </button>
              </div>

              {/* SPECIFIC TAB SIMULATION */}
              {activeTab === 'vald' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Countermovement Jump (CMJ)</div>
                    <div className="text-2xl font-black text-white">8.4% Asymmetry</div>
                    <div className="text-[11px] text-emerald-400">Within acceptable return-to-sprint envelope (&lt; 10%)</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">VALD ForceDecks v4.1 Serial #FD-9920</div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">NordBord Eccentric Hamstring</div>
                    <div className="text-2xl font-black text-cyan-400">380 N / 365 N</div>
                    <div className="text-[11px] text-slate-300">Bilateral Symmetry Ratio: 96.0%</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Target: 350N Minimum Threshold Cleared</div>
                  </div>
                </div>
              )}

              {activeTab === 'catapult' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Max Sprint Velocity</div>
                    <div className="text-2xl font-black text-emerald-400">9.4 m/s (33.8 km/h)</div>
                    <div className="text-[11px] text-slate-300">94.8% of pre-injury match maximum baseline</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Vector S7 Live GPS Beacon #091</div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">High Metabolic Load (HMLD)</div>
                    <div className="text-2xl font-black text-white">412 Meters</div>
                    <div className="text-[11px] text-purple-400">Tissue recovery tolerance: Green Tier</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Session Duration: 42 mins on pitch</div>
                  </div>
                </div>
              )}

              {activeTab === 'statsports' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Deceleration Load (&gt;3.5 m/s²)</div>
                    <div className="text-2xl font-black text-purple-400">28 Events</div>
                    <div className="text-[11px] text-slate-300">Zero compensatory rotary mechanics noted</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">STATSports APEX 100Hz IMU</div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Dynamic Stress Load (DSL)</div>
                    <div className="text-2xl font-black text-white">184.2 AU</div>
                    <div className="text-[11px] text-emerald-400">Match readiness benchmark achieved</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Dataverse Table: kops_telemetry_statsports</div>
                  </div>
                </div>
              )}

              {activeTab === 'biometrics' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Overnight HRV Status</div>
                    <div className="text-2xl font-black text-cyan-400">74 ms (+8% vs 30d avg)</div>
                    <div className="text-[11px] text-emerald-400">Autonomic Nervous System Recovery: Optimal</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Whoop 4.0 Biometric Ingestion</div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2 shadow-inner">
                    <div className="text-xs text-slate-400 font-semibold">Sleep Readiness &amp; Temp Deviation</div>
                    <div className="text-2xl font-black text-white">88 Score / -0.2°F</div>
                    <div className="text-[11px] text-slate-300">Zero systemic inflammatory flare detected</div>
                    <div className="pt-2 text-[10px] text-slate-500 font-mono">Oura Ring Horizon Health API</div>
                  </div>
                </div>
              )}

              {/* DATAVERSE ROUTING ARCHITECTURE CALLOUT */}
              <div className="p-4 rounded-2xl bg-[#05070c] border border-cyan-500/30 flex items-center justify-between gap-4 shadow-inner">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="text-xs">
                    <div className="font-bold text-white">Microsoft Dataverse Single Source of Truth</div>
                    <div className="text-slate-400">All sensor telemetry is matched to athlete EHR record via FHIR Observation resources.</div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex text-[11px] font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-800 px-2.5 py-1 rounded">
                  256-Bit Encrypted
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
