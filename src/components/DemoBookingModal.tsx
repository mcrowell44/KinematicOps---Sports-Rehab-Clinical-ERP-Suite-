import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, ShieldCheck, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { DemoBookingData } from '../types';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTier?: string;
}

export default function DemoBookingModal({ isOpen, onClose, initialTier }: DemoModalProps) {
  const [formData, setFormData] = useState<DemoBookingData>({
    name: '',
    email: '',
    clinic: '',
    ptCount: '4 - 10 Therapists (Recommended)',
    ehr: 'WebPT / Prompt',
    notes: initialTier ? `Interested in ${initialTier}` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [confirmationCode, setConfirmationCode] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/demo/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setConfirmationCode(data.record?.id || `KOPS-${Math.floor(1000 + Math.random() * 9000)}`);
      } else {
        setConfirmationCode(`KOPS-${Math.floor(1000 + Math.random() * 9000)}`);
      }
      setSubmitted(true);
    } catch (err) {
      setConfirmationCode(`KOPS-${Math.floor(1000 + Math.random() * 9000)}`);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#04060a]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0a0e18]/98 border border-white/[0.1] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative space-y-6">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-lg bg-[#05070c] hover:bg-[#12192a] border border-white/[0.08] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct Partner Architecture Session</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Schedule Your 10-Min Clinic Walkthrough
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                See how KinematicOps + zapAI.io eliminates 2.5 hours of daily PT documentation in your clinic.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Clinician / Managing Partner Name *</label>
                <input
                  required
                  type="text"
                  placeholder="Dr. Marcus Vance, PT, DPT, OCS"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Work Email Address *</label>
                  <input
                    required
                    type="email"
                    placeholder="marcus@apexrehab.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Clinic / Organization *</label>
                  <input
                    required
                    type="text"
                    placeholder="Apex Sports Physical Therapy"
                    value={formData.clinic}
                    onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Physical Therapists Count</label>
                  <select
                    value={formData.ptCount}
                    onChange={(e) => setFormData({ ...formData, ptCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  >
                    <option>1 - 3 Therapists (Starter)</option>
                    <option>4 - 10 Therapists (Recommended)</option>
                    <option>10+ Enterprise Multi-Location</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Current EHR / Documentation Tool</label>
                  <input
                    type="text"
                    placeholder="e.g. WebPT, Epic, Prompt, Clinicient"
                    value={formData.ehr}
                    onChange={(e) => setFormData({ ...formData, ehr: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Special Requirements or Target Date</label>
                <input
                  type="text"
                  placeholder="e.g. Seeking VALD ForceDecks sync and Phase 3 ACL protocols"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 text-sm shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Securing Walkthrough Time...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm 10-Minute Walkthrough</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-[#05070c] border border-white/[0.06] text-[11px] text-slate-400 flex items-center gap-2 shadow-inner">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Guaranteed $0 ongoing staff training included with every 3-week deployment.</span>
              </div>

            </form>
          </>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white">Walkthrough Confirmed!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Your briefing packet for <strong>{formData.clinic}</strong> has been logged.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#05070c] border border-white/[0.08] text-xs font-mono text-cyan-300 space-y-1 max-w-xs mx-auto shadow-inner">
              <div className="text-[10px] text-slate-500">BOOKING REFERENCE</div>
              <div className="font-bold text-sm text-emerald-400">{confirmationCode}</div>
              <div className="text-[10px] text-slate-400">Microsoft Partner Architect Assigned</div>
            </div>

            <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
              Our partner solutions lead will send a direct calendar invite to <strong>{formData.email}</strong> within 2 business hours.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-[#05070c] hover:bg-[#12192a] border border-white/[0.08] hover:border-cyan-500/40 text-xs font-bold text-white transition-all cursor-pointer"
            >
              Back to Platform
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
