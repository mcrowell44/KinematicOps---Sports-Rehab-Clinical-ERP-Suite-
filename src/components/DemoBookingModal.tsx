import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, ShieldCheck, ArrowRight, Loader2, Sparkles, Mail, Send, ExternalLink, Clock, Phone } from 'lucide-react';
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
    phone: '',
    clinic: '',
    ptCount: '4 - 10 Therapists (Recommended)',
    ehr: 'WebPT / Prompt',
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM - 12:00 PM EST)',
    notes: initialTier ? `Interested in ${initialTier}` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [confirmationCode, setConfirmationCode] = useState<string>('');
  const [generatedMailto, setGeneratedMailto] = useState<string>('');

  if (!isOpen) return null;

  const buildMailtoUri = (data: DemoBookingData, code: string) => {
    const toEmail = "marcus@zapai.io";
    const ccEmail = "marcus@cdmweb.store";
    const subject = `[10-Min Demo Request] KinematicOps Walkthrough - ${data.clinic} (${data.name})`;
    const body = `Hello Marcus & KinematicOps Architecture Team,

A new 10-Minute Clinic Walkthrough & Demo has been requested through the KinematicOps platform:

--------------------------------------------------
REGISTRATION & CLINICAL PROFILE
--------------------------------------------------
• Clinician / Partner Name: ${data.name}
• Work Email: ${data.email}
• Phone / Direct Contact: ${data.phone || "N/A"}
• Clinic / Organization: ${data.clinic}
• Physical Therapists Count: ${data.ptCount || "4 - 10 Therapists"}
• Current EHR / Tooling: ${data.ehr || "WebPT / Standard"}
• Preferred Date: ${data.preferredDate || "Earliest Available"}
• Preferred Time Window: ${data.preferredTime || "Morning Slot"}
• Notes & Target Protocols: ${data.notes || "10-minute ambient voice & Dynamics 365 overview"}
• Reference ID: ${code}
--------------------------------------------------

Please confirm the calendar invite and assign a Microsoft Partner Solutions Architect.

Best regards,
${data.name}`;

    return `mailto:${encodeURIComponent(toEmail)}?cc=${encodeURIComponent(ccEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedCode = `KOPS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmationCode(generatedCode);

    try {
      const response = await fetch('/api/demo/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      let mailtoLink = '';
      if (response.ok) {
        const resData = await response.json();
        const refId = resData.record?.id || generatedCode;
        setConfirmationCode(refId);
        mailtoLink = resData.mailtoUrl || buildMailtoUri(formData, refId);
      } else {
        mailtoLink = buildMailtoUri(formData, generatedCode);
      }

      setGeneratedMailto(mailtoLink);
      setSubmitted(true);

      // Automatically trigger opening the pre-filled email client
      if (mailtoLink) {
        window.location.href = mailtoLink;
      }
    } catch (err) {
      const fallbackMailto = buildMailtoUri(formData, generatedCode);
      setGeneratedMailto(fallbackMailto);
      setSubmitted(true);
      if (fallbackMailto) {
        window.location.href = fallbackMailto;
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerEmailClient = () => {
    if (generatedMailto) {
      window.location.href = generatedMailto;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#04060a]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0a0e18]/98 border border-white/[0.1] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative space-y-6 my-auto">
        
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
                <span>10-Minute Fast-Track Walkthrough</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Book Your 10-Min Demo
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                See how KinematicOps + zapAI.io eliminates 2.5 hours of daily PT documentation in your clinic.
              </p>
            </div>

            {/* RECIPIENT DISPATCH NOTICE */}
            <div className="p-3 rounded-2xl bg-[#060b17] border border-cyan-500/25 flex items-center justify-between text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Direct dispatch to <strong>marcus@zapai.io</strong> (cc: <strong>marcus@cdmweb.store</strong>)</span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
                10-Min Slot
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              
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
                  <label className="block text-slate-300 font-semibold mb-1">Phone / Mobile (Optional)</label>
                  <input
                    type="tel"
                    placeholder="(555) 234-5678"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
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
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={formData.preferredDate || ''}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred 10-Min Window</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                  >
                    <option>Morning (9:00 AM - 12:00 PM EST)</option>
                    <option>Afternoon (1:00 PM - 4:00 PM EST)</option>
                    <option>Late Afternoon (4:00 PM - 6:00 PM EST)</option>
                    <option>Earliest Available Next Business Day</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Current EHR &amp; Clinical Focus Notes</label>
                <input
                  type="text"
                  placeholder="e.g. WebPT / Seeking VALD ForceDecks sync and Phase 3 ACL protocols"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all shadow-inner"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 hover:brightness-110 text-sm shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Registering &amp; Preparing Email...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Book 10-Min Demo &amp; Dispatch Email</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="p-2.5 rounded-xl bg-[#05070c] border border-white/[0.06] text-[11px] text-slate-400 flex items-center justify-between shadow-inner">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Opens a pre-filled email to marcus@zapai.io &amp; cc: marcus@cdmweb.store</span>
                </div>
              </div>

            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white">10-Minute Walkthrough Registered!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Your clinical briefing packet for <strong>{formData.clinic}</strong> has been registered.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#05070c] border border-cyan-500/30 text-xs font-mono text-cyan-300 space-y-1 max-w-sm mx-auto shadow-inner text-left">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 mb-1.5">
                <span className="text-[10px] text-slate-400">BOOKING REFERENCE:</span>
                <span className="font-bold text-emerald-400">{confirmationCode}</span>
              </div>
              <div className="text-[11px] text-slate-300">
                <div className="truncate"><span className="text-slate-500">To:</span> marcus@zapai.io</div>
                <div className="truncate"><span className="text-slate-500">CC:</span> marcus@cdmweb.store</div>
                <div className="truncate"><span className="text-slate-500">Clinic:</span> {formData.clinic} ({formData.ptCount})</div>
              </div>
            </div>

            <div className="space-y-2 max-w-sm mx-auto">
              <button
                onClick={triggerEmailClient}
                className="w-full py-3 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Re-Open Pre-Filled Email Client</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl bg-[#05070c] hover:bg-[#12192a] border border-white/[0.08] hover:border-cyan-500/40 text-xs font-semibold text-slate-300 transition-all cursor-pointer"
              >
                Done / Back to KinematicOps Platform
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
