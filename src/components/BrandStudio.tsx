import React, { useState } from 'react';
import { Sparkles, Copy, Check, Download, Palette, Layers, Smartphone, Eye, Share2, ExternalLink, Image as ImageIcon } from 'lucide-react';

export default function BrandStudio() {
  const [activeLogoIndex, setActiveLogoIndex] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const logos = [
    {
      id: 'cyber-k',
      title: '01. Cyber-Kinetic "K" (Official Primary)',
      description: 'Luminous multi-faceted kinetic K blade geometry with precision circuit traces and glowing telemetry nodes, representing high-performance biomechanics and zapAI.io intelligence.',
      svg: `<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#0e1e38" />
      <stop offset="60%" stop-color="#060b17" />
      <stop offset="100%" stop-color="#020409" />
    </radialGradient>
    <linearGradient id="kStemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="40%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#0284c7" />
    </linearGradient>
    <linearGradient id="kUpperGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7" />
      <stop offset="50%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#7dd3fc" />
    </linearGradient>
    <linearGradient id="kLowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0369a1" />
      <stop offset="50%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#38bdf8" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="100" fill="url(#bgGlow)" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="4" />
  <g stroke="#0284c7" stroke-opacity="0.3" stroke-width="2" fill="none">
    <path d="M 40 120 L 140 120 L 180 160 L 180 230" />
    <path d="M 40 380 L 140 380 L 180 340 L 180 280" />
    <path d="M 470 120 L 370 120 L 330 160 L 330 220" />
    <path d="M 470 380 L 370 380 L 330 340 L 330 290" />
  </g>
  <g fill="#38bdf8">
    <circle cx="140" cy="120" r="4" opacity="0.8" />
    <circle cx="370" cy="120" r="4" opacity="0.8" />
    <circle cx="140" cy="380" r="4" opacity="0.8" />
    <circle cx="370" cy="380" r="4" opacity="0.8" />
  </g>
  <polygon points="145,105 205,105 205,407 145,407" fill="url(#kStemGrad)" />
  <polygon points="215,245 315,105 385,105 275,255" fill="url(#kUpperGrad)" />
  <polygon points="245,225 385,407 315,407 195,260" fill="url(#kLowerGrad)" />
  <polygon points="155,115 195,115 195,397 155,397" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.6" />
  <polygon points="228,240 318,115 372,115 272,250" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.7" />
  <polygon points="252,235 372,397 320,397 210,265" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.6" />
</svg>`
    },
    {
      id: 'pulse',
      title: '02. Kinematic Pulse Waveform',
      description: 'Bio-dynamic pulse waveform encased inside a precision geometric hexagon, symbolizing telemetry fusion and ambient voice precision.',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06B6D4" />
      <stop offset="50%" stop-color="#3B82F6" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
  </defs>
  <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" stroke="url(#grad1)" stroke-width="4" fill="#070A10" />
  <path d="M22 52 L35 52 L42 30 L52 70 L60 42 L68 56 L78 52" stroke="url(#grad1)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="42" cy="30" r="3.5" fill="#06B6D4" />
  <circle cx="52" cy="70" r="3.5" fill="#10B981" />
</svg>`
    },
    {
      id: 'arrowhead',
      title: '03. Kinetic Arrowhead',
      description: 'Triple accelerating chevrons representing the Patient-to-Pitch progression from acute injury to match readiness.',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06B6D4" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
  </defs>
  <path d="M18 25 L40 50 L18 75" stroke="#334155" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M42 25 L64 50 L42 75" stroke="#06B6D4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M66 25 L88 50 L66 75" stroke="#10B981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
</svg>`
    },
    {
      id: 'crest',
      title: '04. Dataverse Clinical Crest',
      description: 'Enterprise shield silhouette integrating interconnected Dataverse telemetry nodes and clinical cross core.',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6" />
      <stop offset="100%" stop-color="#06B6D4" />
    </linearGradient>
  </defs>
  <path d="M50 8 L85 22 V55 C85 75 50 92 50 92 C50 92 15 75 15 55 V22 Z" stroke="url(#grad3)" stroke-width="4" fill="#090D16" />
  <path d="M50 30 V70 M30 50 H70" stroke="#10B981" stroke-width="5" stroke-linecap="round" />
  <circle cx="50" cy="50" r="8" fill="#06B6D4" />
</svg>`
    }
  ];

  const handleCopySvg = () => {
    navigator.clipboard.writeText(logos[activeLogoIndex].svg);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="brand-studio" className="relative z-10 py-20 bg-[#06080d]/90 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Palette className="w-3.5 h-3.5" />
            <span>Brand Identity &amp; Asset Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            KinematicOps Official Visual Identity
          </h2>
          <p className="text-slate-400 mt-3 text-base leading-relaxed">
            Engineered for high-end sports medicine clinics, orthopedic hospital wings, and iPad bedside charting software.
          </p>
        </div>

        {/* LOGO STUDIO GRID */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-14">
          
          {/* LEFT: 4 LOGO CARDS */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {logos.map((logo, idx) => {
              const isSelected = activeLogoIndex === idx;
              return (
                <button
                  key={logo.id}
                  onClick={() => setActiveLogoIndex(idx)}
                  className={`p-6 rounded-2xl border text-center transition-all flex flex-col items-center justify-between min-h-[220px] cursor-pointer ${
                    isSelected
                      ? 'bg-[#0d1627] border-cyan-400 shadow-[0_10px_25px_rgba(6,182,212,0.2)] ring-1 ring-cyan-400/50'
                      : 'bg-[#080b12]/80 border-white/[0.06] hover:border-white/[0.14]'
                  }`}
                >
                  <div className="w-20 h-20 p-2 my-auto drop-shadow-[0_0_15px_rgba(6,182,212,0.2)]" dangerouslySetInnerHTML={{ __html: logo.svg }} />
                  <div className="mt-3">
                    <div className={`font-bold text-xs ${isSelected ? 'text-cyan-400' : 'text-slate-300'}`}>
                      {logo.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: SELECTED LOGO INSPECTOR & SVG CODE */}
          <div className="lg:col-span-6 bg-[#0a0e18]/95 rounded-3xl border border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <div>
                <h3 className="font-bold text-white text-lg">{logos[activeLogoIndex].title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{logos[activeLogoIndex].description}</p>
              </div>
              <button
                onClick={handleCopySvg}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-cyan-300 transition-all shrink-0 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'SVG Copied!' : 'Copy Vector SVG'}</span>
              </button>
            </div>

            {/* LIVE BRAND APPAREL / TABLET PREVIEW */}
            <div className="p-6 rounded-2xl bg-[#05070c] border border-white/[0.06] flex items-center justify-center gap-8 shadow-inner">
              <div className="w-24 h-24 p-2 shrink-0 drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]" dangerouslySetInnerHTML={{ __html: logos[activeLogoIndex].svg }} />
              <div>
                <div className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                  <span>KINEMATIC</span>
                  <span className="text-cyan-400">OPS</span>
                </div>
                <div className="text-xs font-semibold text-emerald-400">Powered by zapAI.io</div>
                <div className="text-[10px] text-slate-500 font-mono mt-1">OFFICIAL MICROSOFT PARTNER SOLUTION</div>
              </div>
            </div>

            {/* SVG SOURCE CODE */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Clean Scalable Vector Code</div>
              <pre className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.06] text-[10px] font-mono text-cyan-300 overflow-x-auto max-h-32 shadow-inner">
                {logos[activeLogoIndex].svg}
              </pre>
            </div>

          </div>

        </div>

        {/* OPEN GRAPH & SOCIAL MEDIA ASSETS KIT */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-[#080d1a]/90 border border-cyan-500/20 shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[11px] font-semibold border border-cyan-500/25 mb-1.5">
                <Share2 className="w-3 h-3 text-cyan-400" />
                <span>Production Social Media &amp; Meta Assets</span>
              </div>
              <h3 className="text-xl font-bold text-white">Open Graph, Favicon &amp; Social Card Kit</h3>
              <p className="text-xs text-slate-400 mt-1">
                Optimized 1200×630px social previews, vector SVG favicons, and 180×180px Apple touch icons generated from the Cyber-Kinetic logo.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/og-image.png"
                download="kinematicops-og-image.png"
                className="px-3.5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 hover:bg-cyan-300 transition-all shadow-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download OG Banner</span>
              </a>
              <a
                href="/favicon.svg"
                download="kinematicops-favicon.svg"
                className="px-3.5 py-2 rounded-xl bg-[#05070c] border border-white/[0.1] text-slate-200 text-xs font-bold flex items-center gap-1.5 hover:bg-[#111827] transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG Icon</span>
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-6 items-center">
            {/* 16:9 SOCIAL PREVIEW CARD */}
            <div className="md:col-span-8 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#03060c] shadow-2xl group relative">
              <img
                src="/og-image.png"
                alt="KinematicOps Open Graph Social Banner"
                className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[10px] font-mono text-cyan-300 border border-white/10">
                1200 × 630 px (16:9)
              </div>
            </div>

            {/* FAVICONS & TOUCH ICONS BREAKDOWN */}
            <div className="md:col-span-4 space-y-4">
              <div className="p-4 rounded-2xl bg-[#05070c] border border-white/[0.08] flex items-center gap-4">
                <img src="/favicon.svg" alt="KinematicOps Favicon" className="w-14 h-14 rounded-xl border border-cyan-500/30 p-1 bg-[#060b17]" />
                <div>
                  <div className="font-bold text-sm text-white">favicon.svg &amp; .ico</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Scalable browser tab vector icon</div>
                  <div className="text-[10px] font-mono text-emerald-400 mt-1">Status: Active on /index.html</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#05070c] border border-white/[0.08] flex items-center gap-4">
                <img src="/apple-touch-icon.png" alt="Apple Touch Icon" className="w-14 h-14 rounded-2xl border border-white/10 p-1 bg-[#060b17]" />
                <div>
                  <div className="font-bold text-sm text-white">apple-touch-icon.png</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">180×180 iOS &amp; iPad Home Screen icon</div>
                  <div className="text-[10px] font-mono text-cyan-400 mt-1">Status: Active in manifest</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#05070c] border border-white/[0.08] flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl border border-white/10 bg-[#060b17] flex items-center justify-center text-cyan-400">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white">twitter:image &amp; og:image</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">LinkedIn, Twitter/X, Discord cards</div>
                  <div className="text-[10px] font-mono text-purple-400 mt-1">Status: Fully qualified HTTPS URL</div>
                </div>
              </div>

              {/* SOCIAL DEBUGGER RE-SCRAPE ACTIONS */}
              <div className="p-4 rounded-2xl bg-[#03060c] border border-cyan-500/20 space-y-2.5">
                <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Social Media Scrape Refresh</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Facebook &amp; LinkedIn cache link previews. If you shared before the absolute URL was updated, click below to force Facebook to scrape the new 1200×630 image:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href="https://developers.facebook.com/tools/debug/?q=https%3A%2F%2Fais-pre-c4ywiwodzyu6byahpcfdcx-195070061066.us-east1.run.app%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-300 text-[11px] font-semibold flex items-center gap-1 hover:bg-blue-600/50 transition-colors"
                  >
                    <span>Facebook Debugger ↗</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/post-inspector/inspect/https:%2F%2Fais-pre-c4ywiwodzyu6byahpcfdcx-195070061066.us-east1.run.app%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-sky-600/30 border border-sky-500/40 text-sky-300 text-[11px] font-semibold flex items-center gap-1 hover:bg-sky-600/50 transition-colors"
                  >
                    <span>LinkedIn Inspector ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BRAND TOKENS & TYPOGRAPHY ROW */}
        <div className="grid md:grid-cols-2 gap-6 text-xs">
          
          {/* COLOR TOKENS */}
          <div className="p-6 rounded-2xl bg-[#0a0e18]/90 border border-white/[0.08] space-y-4 backdrop-blur-xl shadow-lg">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              <span>Core Palette &amp; Contrast Specs</span>
            </h4>
            <div className="grid grid-cols-4 gap-3">
              <div className="space-y-1 text-center">
                <div className="h-10 rounded-lg bg-[#06B6D4] shadow-[0_0_12px_rgba(6,182,212,0.3)]" />
                <div className="font-bold text-slate-200">Cyan #06B6D4</div>
                <div className="text-[10px] text-slate-500">Dynamics / AI</div>
              </div>
              <div className="space-y-1 text-center">
                <div className="h-10 rounded-lg bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.3)]" />
                <div className="font-bold text-slate-200">Emerald #10B981</div>
                <div className="text-[10px] text-slate-500">Clinical / Rehab</div>
              </div>
              <div className="space-y-1 text-center">
                <div className="h-10 rounded-lg bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.3)]" />
                <div className="font-bold text-slate-200">Blue #3B82F6</div>
                <div className="text-[10px] text-slate-500">Enterprise Cloud</div>
              </div>
              <div className="space-y-1 text-center">
                <div className="h-10 rounded-lg bg-[#05070c] border border-white/[0.1] shadow-inner" />
                <div className="font-bold text-slate-200">Dark #05070C</div>
                <div className="text-[10px] text-slate-500">Bedside High-Contrast</div>
              </div>
            </div>
          </div>

          {/* TYPOGRAPHY */}
          <div className="p-6 rounded-2xl bg-[#0a0e18]/90 border border-white/[0.08] space-y-3 backdrop-blur-xl shadow-lg">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>Typography &amp; Information Hierarchy</span>
            </h4>
            <div className="space-y-2 text-slate-300">
              <div className="flex justify-between border-b border-white/[0.06] pb-1.5">
                <span className="font-semibold text-white">Display &amp; Headings:</span>
                <span className="text-cyan-400 font-medium">Plus Jakarta Sans / Syne (800 Extrabold)</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-1.5">
                <span className="font-semibold text-white">Body Text:</span>
                <span className="text-slate-400 font-medium">Inter (16px base, 1.6 line height)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-white">Clinical Telemetry:</span>
                <span className="text-emerald-400 font-mono font-medium">JetBrains Mono (Dataverse &amp; ROM)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

