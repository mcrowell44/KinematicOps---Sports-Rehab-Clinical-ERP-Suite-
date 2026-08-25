import React, { useState } from 'react';
import { 
  X, FileText, CheckCircle2, Copy, Check, Database, 
  Layers, Shield, Send, Users, Cpu, ArrowRight, ExternalLink 
} from 'lucide-react';

interface BlueprintProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MasterBlueprintViewer({ isOpen, onClose }: BlueprintProps) {
  const [activeSection, setActiveSection] = useState<'exec' | 'problem' | 'arch' | 'gtm' | 'sprint' | 'sales'>('exec');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  if (!isOpen) return null;

  const coldEmailTemplate = `Subject: Quick question regarding documentation overhead at {{Clinic_Name}}

Hi {{First_Name}},

Most sports rehab directors I speak with find their PTs losing 1.5 to 2 hours every day wrestling with fragmented EHR charting and manual return-to-play tracking instead of treating high-performance athletes.

As a Microsoft Partner, we deployed an enterprise pipeline using Microsoft Dynamics and zapAI.io that automates clinical intake, progress notes, and billing workflows in real time.

To ensure high adoption, we handle the entire 3-week deployment and include continuous, ongoing staff training at no extra charge so your team never defaults back to spreadsheets.

Open to a 10-minute walkthrough this Thursday at 2:00 PM to see the live workflow in action?

Best,
Marcus Crowell
Partner Solutions Architect | Kinematic Ops`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(coldEmailTemplate);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#04060a]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#0a0e18]/98 border border-white/[0.1] rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden relative backdrop-blur-xl">
        
        {/* MODAL HEADER */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-[#05070c]/90 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/30 shadow-inner">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg text-white">KinematicOps: Master Strategy &amp; Technical Blueprint</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">v4.2 PROD</span>
              </div>
              <div className="text-xs text-slate-400">Executive Handoff, Technical Architecture &amp; Commercial GTM Strategy</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#05070c] hover:bg-[#12192a] border border-white/[0.08] text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SUB-NAV TABS */}
        <div className="px-6 py-3 border-b border-white/[0.06] bg-[#05070c]/60 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => setActiveSection('exec')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'exec' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Executive Summary
          </button>

          <button
            onClick={() => setActiveSection('problem')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'problem' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Problem vs Solution
          </button>

          <button
            onClick={() => setActiveSection('arch')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'arch' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3. Technical Architecture
          </button>

          <button
            onClick={() => setActiveSection('gtm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'gtm' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            4. GTM &amp; Economics
          </button>

          <button
            onClick={() => setActiveSection('sprint')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'sprint' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            5. 3-Week Sprint
          </button>

          <button
            onClick={() => setActiveSection('sales')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeSection === 'sales' ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            6. Outbound Sales Kit
          </button>
        </div>

        {/* MODAL BODY (SCROLLABLE) */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed">
          
          {/* 1. EXECUTIVE SUMMARY */}
          {activeSection === 'exec' && (
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">1. Executive Summary &amp; Core Concept</h4>
              <p>
                <strong>KinematicOps</strong> is a productized B2B consultancy and SaaS platform built for high-performance sports rehabilitation clinics, orthopedic surgery groups, and elite athletic performance centers.
              </p>
              <p>
                By unifying <strong>zapAI.io</strong> ambient voice engine with <strong>Microsoft Dynamics 365</strong> and <strong>Microsoft Power Platform</strong>, KinematicOps bridges the gap between high-level enterprise ERP infrastructure and the fast-paced, hands-on needs of physical therapy practices.
              </p>
              
              <div className="p-4 rounded-2xl bg-[#05070c] border border-cyan-500/30 space-y-2 shadow-inner">
                <div className="font-bold text-cyan-400 text-sm">The Core Value Proposition: "Patient-to-Pitch" Automation</div>
                <p className="text-xs text-slate-300">
                  Physical therapists (PTs) and sports medicine clinicians spend upwards of 2.5 to 3 hours every day on manual documentation, fragmented EHR entry, CPT coding, and athlete progress reporting. KinematicOps replaces paper, Excel, and legacy medical software with an automated, HIPAA-compliant pipeline that handles ambient voice scribing, real-time SOAP note structuring, wearable data ingestion, and automated insurance billing.
                </p>
              </div>
            </div>
          )}

          {/* 2. PROBLEM VS SOLUTION */}
          {activeSection === 'problem' && (
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">2. Problem vs. Solution Matrix</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-white/[0.08] rounded-xl overflow-hidden">
                  <thead className="bg-[#05070c] text-slate-400 uppercase font-mono">
                    <tr>
                      <th className="p-3.5 border-b border-white/[0.08]">Pain Point in Sports Rehab</th>
                      <th className="p-3.5 border-b border-white/[0.08] text-cyan-400">KinematicOps Solution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] bg-[#070b14]/50">
                    <tr>
                      <td className="p-3.5 font-semibold text-slate-200">Documentation Burnout: PTs spend 35% of workday typing notes.</td>
                      <td className="p-3.5 text-slate-300">Ambient AI Scribe (zapAI.io): Hands-free voice capture converts natural clinical conversation into structured SOAP notes instantly.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-slate-200">Data Silos: Force plates, GPS wearables, and clinical notes live in separate apps.</td>
                      <td className="p-3.5 text-slate-300">Microsoft Dataverse Hub: Single source of truth unifying telemetry (VALD, Catapult) with Dynamics 365 patient records.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-slate-200">Low Software Adoption: Staff revert to spreadsheets due to complex ERP UI.</td>
                      <td className="p-3.5 text-slate-300 font-medium text-emerald-400">$0 Ongoing Staff Training Guarantee: Included in the monthly retainer to ensure 100% staff onboarding with zero added cost.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-slate-200">Delayed Billing &amp; Leakage: Manual CPT/ICD-10 coding leads to billing backlogs.</td>
                      <td className="p-3.5 text-slate-300">Automated Billing Triggers: Power Automate flows auto-tag CPT 97110, 97112, 97530 units based on ambient voice evaluation.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. TECHNICAL ARCHITECTURE */}
          {activeSection === 'arch' && (
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">3. Product Architecture &amp; Technical Adaptation</h4>
              
              <div className="p-4 rounded-2xl bg-[#05070c] border border-white/[0.08] font-mono text-xs text-cyan-300 overflow-x-auto shadow-inner">
                <pre className="leading-relaxed">
{`┌─────────────────────────────────────────────────────────────────────────────────┐
│                              KINEMATIC OPS LAYER                                │
│                                                                                 │
│   ┌───────────────────────────┐         ┌───────────────────────────────────┐   │
│   │         zapAI.io          │         │       Microsoft Power Platform    │   │
│   │                           │         │                                   │   │
│   │ • Ambient AI Voice Engine │ ──────► │ • Power Apps (Clinician Tablet)   │   │
│   │ • Clinical NLP & SOAP     │         │ • Power Automate (Billing Flows)  │   │
│   │ • ICD-10/CPT Auto-Tagging │         │ • Power BI (Physician Dashboard) │   │
│   └─────────────┬─────────────┘         └─────────────────┬─────────────────┘   │
└─────────────────│─────────────────────────────────────────│─────────────────────┘
                  │                                         │
                  ▼                                         ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     MICROSOFT DATAVERSE (UNIFIED CORE)                          │
│                                                                                 │
│  [Patient Intake] ──► [Acute] ──► [Dynamic Load] ──► [RTP Index] ──► [Clearance] │
└───────────────────────────────────────┬─────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        WEARABLE & TELEMETRY CONNECTORS                          │
│                                                                                 │
│    VALD ForceDecks  │  Catapult GPS  │  STATSports  │  Whoop/Oura Biometrics    │
└─────────────────────────────────────────────────────────────────────────────────┘`}
                </pre>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="font-bold text-white">Intelligence Layer (zapAI.io)</div>
                  <p className="text-slate-400 mt-1">Custom ambient voice capture engine fine-tuned for sports medicine terminology (ROM, force deficit, quad torque asymmetry, ligamentous stress tests).</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="font-bold text-white">Enterprise Backbone (Dynamics 365)</div>
                  <p className="text-slate-400 mt-1">Manages patient entities, appointment scheduling, billing lifecycle, and HIPAA-compliant cloud storage (Azure Blob Hot Tier / Azure SQL).</p>
                </div>
              </div>
            </div>
          )}

          {/* 4. GTM & ECONOMICS */}
          {activeSection === 'gtm' && (
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">4. Go-To-Market (GTM) &amp; Commercial Strategy</h4>
              <p>
                KinematicOps shifts the market model from standard "hours-for-hire" IT consulting to <strong>Productized Implementation + High-Margin Managed Retainer</strong>.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="text-slate-400">Starter Clinic</div>
                  <div className="text-xl font-black text-white mt-1">$7,500</div>
                  <div className="text-[11px] text-cyan-400 mt-0.5">+ $500 / mo per M.D.</div>
                </div>

                <div className="p-4 rounded-xl bg-[#05070c] border border-cyan-500/30 shadow-inner">
                  <div className="text-cyan-400 font-semibold">Performance Academy</div>
                  <div className="text-xl font-black text-white mt-1">$15,000</div>
                  <div className="text-[11px] text-emerald-400 mt-0.5">+ $500 / mo per M.D.</div>
                </div>

                <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="text-slate-400">Elite Pro / Enterprise</div>
                  <div className="text-xl font-black text-white mt-1">$25,000</div>
                  <div className="text-[11px] text-purple-400 mt-0.5">+ $500 / mo per M.D.</div>
                </div>
              </div>
            </div>
          )}

          {/* 5. 3-WEEK SPRINT */}
          {activeSection === 'sprint' && (
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">5. 3-Week Turnkey Implementation Sprint</h4>
              
              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="font-bold text-cyan-400 text-sm">Week 1: Architecture &amp; Data Ingestion</div>
                  <p className="text-slate-300 mt-1">Audit existing EHR/intake pipelines. Provision Dataverse tables and map zapAI.io return-to-play stages to Dynamics 365 entities. Establish HIPAA/GDPR cloud data safeguards (AES-256 encryption).</p>
                </div>

                <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="font-bold text-emerald-400 text-sm">Week 2: Workflow Automation &amp; Integration</div>
                  <p className="text-slate-300 mt-1">Configure ambient voice documentation algorithms. Auto-tag injury progressions and configure insurance CPT billing trigger flows. Build clinician mobile views in Power Apps and surgeon views in Power BI.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] shadow-inner">
                  <div className="font-bold text-purple-400 text-sm">Week 3: Staff Onboarding &amp; Go-Live</div>
                  <p className="text-slate-300 mt-1">Execute interactive staff walkthroughs on bedside tablets. Configure clinician login permissions and RBAC. Launch live parallel charting with on-demand support.</p>
                </div>
              </div>
            </div>
          )}

          {/* 6. OUTBOUND SALES KIT */}
          {activeSection === 'sales' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-bold text-white">6. Outbound Sales &amp; Pitch Assets</h4>
                <button
                  onClick={handleCopyEmail}
                  className="px-3.5 py-1.5 rounded-lg bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 hover:bg-cyan-300 transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Cold Email'}</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                {coldEmailTemplate}
              </div>

              <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.08] text-xs space-y-2 shadow-inner">
                <div className="font-bold text-white">The 3-Slide Sales Pitch Outline:</div>
                <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                  <li><strong>Slide 1: The Bottleneck:</strong> "Your physical therapists lose 2.5 hours every day wrestling with fragmented software and documentation instead of treating athletes."</li>
                  <li><strong>Slide 2: The Solution:</strong> "An enterprise-grade, HIPAA-compliant pipeline powered by Microsoft Dynamics and zapAI.io that automates intake, charting, and progress tracking hands-free."</li>
                  <li><strong>Slide 3: The Risk Eliminator:</strong> "Turn-key deployment in 3 weeks, backed by continuous, $0 ongoing staff training so your team never defaults back to paper or Excel."</li>
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
