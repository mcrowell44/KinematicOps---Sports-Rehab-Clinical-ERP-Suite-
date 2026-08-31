import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, MicOff, Volume2, Sparkles, FileText, CheckCircle2, Copy, Check, 
  RotateCcw, Database, Code, Activity, ShieldCheck, ChevronRight, Stethoscope,
  Send, AlertCircle, Headphones, MessageSquare, Zap, Play, Square, ExternalLink
} from 'lucide-react';
import { clinicalPresets, elevenLabsVoiceAgentConfig } from '../data/clinicalData';
import { SoapNote, ClinicalPreset } from '../types';

interface AmbientScribeProps {
  onStageSelect?: (stageIndex: number) => void;
}

export default function AmbientScribeSimulator({ onStageSelect }: AmbientScribeProps) {
  const [selectedPreset, setSelectedPreset] = useState<ClinicalPreset>(clinicalPresets[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [inputMode, setInputMode] = useState<'elevenlabs' | 'simulation' | 'mic'>('elevenlabs');
  const [isGeneratingSoap, setIsGeneratingSoap] = useState(false);
  const [soapData, setSoapData] = useState<SoapNote | null>(null);
  const [activeOutputTab, setActiveOutputTab] = useState<'soap' | 'billing' | 'dataverse' | 'fhir'>('soap');
  const [copied, setCopied] = useState(false);
  const [agentIdCopied, setAgentIdCopied] = useState(false);
  const [apiSource, setApiSource] = useState<string>('zapAI.io + ElevenLabs Engine');
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize initial SOAP output for the default preset
  useEffect(() => {
    generateSoapForText(selectedPreset.transcript, selectedPreset);
  }, []);

  // Handle Preset Switching
  const handleSelectPreset = (preset: ClinicalPreset) => {
    setSelectedPreset(preset);
    setIsRecording(false);
    setRecordingProgress(0);
    setLiveTranscript('');
    stopVoicePlayback();
    generateSoapForText(preset.transcript, preset);
  };

  // Audio Waveform Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw background subtle grid lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      const bars = 48;
      const barWidth = width / bars;
      const isWaveActive = isRecording || isPlayingVoice;

      for (let i = 0; i < bars; i++) {
        let amplitude = 4;
        if (isWaveActive) {
          // Dynamic simulated speech frequency waves
          const wave1 = Math.sin((i * 0.3) + phase) * 20;
          const wave2 = Math.cos((i * 0.15) - (phase * 1.5)) * 14;
          const noise = (Math.random() - 0.5) * 8;
          amplitude = Math.min(38, Math.max(6, Math.abs(wave1 + wave2 + noise)));
        }

        const x = i * barWidth + barWidth * 0.15;
        const bWidth = barWidth * 0.7;
        const bHeight = amplitude * 2;
        const y = centerY - amplitude;

        const gradient = ctx.createLinearGradient(0, y, 0, y + bHeight);
        if (isWaveActive) {
          if (isPlayingVoice) {
            gradient.addColorStop(0, '#a855f7'); // Purple
            gradient.addColorStop(0.5, '#ec4899'); // Pink
            gradient.addColorStop(1, '#06b6d4'); // Cyan
          } else {
            gradient.addColorStop(0, '#06b6d4'); // Cyan
            gradient.addColorStop(0.5, '#3b82f6'); // Blue
            gradient.addColorStop(1, '#10b981'); // Emerald
          }
        } else {
          gradient.addColorStop(0, '#334155');
          gradient.addColorStop(1, '#1e293b');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, bWidth, bHeight, 3);
        ctx.fill();
      }

      phase += isWaveActive ? 0.15 : 0.02;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRecording, isPlayingVoice]);

  // Simulated Scribe Progress Loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && inputMode === 'simulation') {
      if (recordingProgress < 100) {
        interval = setInterval(() => {
          setRecordingProgress((prev) => {
            const next = prev + 4;
            const sliceIndex = Math.floor((next / 100) * selectedPreset.transcript.length);
            setLiveTranscript(selectedPreset.transcript.slice(0, sliceIndex));
            return next;
          });
        }, 120);
      } else {
        setIsRecording(false);
        generateSoapForText(selectedPreset.transcript, selectedPreset);
      }
    }
    return () => clearInterval(interval);
  }, [isRecording, recordingProgress, inputMode, selectedPreset]);

  // Start Simulation, Live Mic or ElevenLabs Scribe
  const handleToggleScribe = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          console.error(e);
        }
      }
      if (liveTranscript.length > 10) {
        generateSoapForText(liveTranscript, selectedPreset);
      }
      return;
    }

    if (inputMode === 'elevenlabs') {
      triggerElevenLabsWidget();
      startSimulation();
      return;
    }

    // Start recording in Live Mic mode
    if (inputMode === 'mic') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            interimTranscript += event.results[i][0].transcript;
          }
          setLiveTranscript(interimTranscript);
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
        setIsRecording(true);
        setLiveTranscript('');
      } else {
        alert('Web Speech API is not supported in this browser. Switching to audio simulation mode.');
        setInputMode('simulation');
        startSimulation();
      }
    } else {
      startSimulation();
    }
  };

  const startSimulation = () => {
    setLiveTranscript('');
    setRecordingProgress(0);
    setIsRecording(true);
  };

  // Trigger floating ElevenLabs ConvAI widget
  const triggerElevenLabsWidget = () => {
    const widget = document.querySelector('elevenlabs-convai');
    if (widget) {
      const shadowRoot = widget.shadowRoot;
      const btn = shadowRoot ? shadowRoot.querySelector('button') : widget.querySelector('button');
      if (btn) {
        (btn as HTMLElement).click();
      } else {
        (widget as HTMLElement).click();
      }
    }
  };

  // Text-to-Speech Voice Playback of SOAP note
  const handleToggleVoicePlayback = () => {
    if (isPlayingVoice) {
      stopVoicePlayback();
      return;
    }

    if (!soapData) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToRead = `Clinical progress note for athlete ${selectedPreset.athlete}. Subjective: ${soapData.subjective}. Objective: ${soapData.objective}. Assessment: ${soapData.assessment}. Plan: ${soapData.plan}.`;
      
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      // Select natural English voice if available
      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(v => (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel')) && v.lang.startsWith('en')) || voices[0];
      if (naturalVoice) utterance.voice = naturalVoice;

      utterance.onstart = () => setIsPlayingVoice(true);
      utterance.onend = () => setIsPlayingVoice(false);
      utterance.onerror = () => setIsPlayingVoice(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopVoicePlayback = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingVoice(false);
  };

  // Call Server-side Gemini API or Fallback
  const generateSoapForText = async (text: string, preset: ClinicalPreset) => {
    setIsGeneratingSoap(true);
    try {
      const response = await fetch('/api/scribe/generate-soap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: text,
          athleteName: preset.athlete,
          injuryType: preset.injury,
          stage: preset.stageName
        })
      });

      if (response.ok) {
        const resData = await response.json();
        if (resData && resData.data) {
          setSoapData(resData.data);
          let label = 'zapAI.io + ElevenLabs Engine';
          if (resData.source === 'gemini-2.5-flash') {
            label = 'ElevenLabs + Gemini 2.5 Flash';
          } else if (resData.source === 'gemini-3.7-flash') {
            label = 'ElevenLabs + Gemini 3.7 Flash';
          } else if (resData.source === 'gemini-2.5-pro') {
            label = 'ElevenLabs + Gemini 2.5 Pro';
          } else if (resData.source) {
            label = 'ElevenLabs Voice Engine';
          }
          setApiSource(label);
        } else {
          throw new Error('Invalid response payload');
        }
      } else {
        throw new Error('Fallback to local');
      }
    } catch (e) {
      // Local fallback
      setSoapData({
        subjective: `Athlete ${preset.athlete} presenting for ${preset.stageName} progress review following ${preset.injury}. Reports controlled soreness (1-2/10), good exercise compliance.`,
        objective: `Active ROM measured at ${preset.rom}. Force asymmetry evaluated at ${preset.asymmetry}. Strength torque output at ${preset.torque}. Special tests confirm ligamentous integrity.`,
        assessment: `Athlete demonstrates symmetrical motor control and safe deceleration mechanics compatible with advancing along the Patient-to-Pitch protocol.`,
        plan: `Dispatched CPT units: ${preset.cptSuggestion.join(', ')}. Power Automate triggered to update Microsoft Dynamics 365 Dataverse patient card.`,
        cptCodes: [
          { code: '97110', description: 'Therapeutic Exercise (Strength/Agility)', units: 3 },
          { code: '97112', description: 'Neuromuscular Re-education (Dynamic Balance)', units: 1 }
        ],
        icd10: 'M23.22 - Meniscal / Ligamentous Derangement (Right)',
        asymmetryPercent: preset.asymmetry,
        romDegrees: preset.rom,
        dataversePayload: {
          entity: 'kops_clinical_progress_note',
          rtp_score: 88,
          clearance_status: preset.stageName,
          encounter_guid: 'enc-2026-pt8092'
        }
      });
      setApiSource('zapAI.io + ElevenLabs Offline Engine');
    } finally {
      setIsGeneratingSoap(false);
    }
  };

  const handleCopyNote = () => {
    if (!soapData) return;
    const textToCopy = `KINEMATICOPS CLINICAL PROGRESS NOTE
Athlete: ${selectedPreset.athlete} | Protocol: ${selectedPreset.injury}
--------------------------------------------------
[S] SUBJECTIVE:
${soapData.subjective}

[O] OBJECTIVE:
${soapData.objective}

[A] ASSESSMENT:
${soapData.assessment}

[P] PLAN & BILLING:
${soapData.plan}

CPT BILLING CODES:
${soapData.cptCodes.map(c => `- CPT ${c.code}: ${c.description} (${c.units} units)`).join('\n')}
ICD-10: ${soapData.icd10}
--------------------------------------------------
Voice Ingestion: ElevenLabs Agent (${elevenLabsVoiceAgentConfig.agentId})
Synced to Microsoft Dynamics 365 Dataverse`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyAgentId = () => {
    navigator.clipboard.writeText(elevenLabsVoiceAgentConfig.agentId);
    setAgentIdCopied(true);
    setTimeout(() => setAgentIdCopied(false), 2500);
  };

  const handleApplyVoiceQuery = (query: string) => {
    setLiveTranscript(query);
    generateSoapForText(query, selectedPreset);
  };

  return (
    <div id="ambient-scribe" className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Hands-Free Ambient AI Scribe Engine</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Natural Clinical Voice to Structured SOAP Notes
        </h2>
        <p className="text-slate-400 mt-3 text-base leading-relaxed">
          Physical therapists speak naturally with their athletes. Powered by <strong className="text-purple-400 font-semibold">ElevenLabs Conversational Voice Agent</strong> &amp; <strong className="text-emerald-400">zapAI.io</strong>, extracting quantitative range of motion, force deficits, and auto-tagging CPT billing units straight into <strong className="text-cyan-400">Microsoft Dynamics 365</strong>.
        </p>

        {/* ELEVENLABS AGENT IDENTIFIER BANNER */}
        <div className="mt-6 p-3.5 rounded-2xl bg-gradient-to-r from-purple-950/50 via-[#0a0f1d]/80 to-cyan-950/50 border border-purple-500/30 flex flex-wrap items-center justify-between gap-3 text-xs shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/40">
              <Headphones className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-100 flex items-center gap-2">
                <span>ElevenLabs Ambient Voice Agent</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] border border-emerald-500/30">Active</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono flex items-center gap-2">
                <span>Agent ID:</span>
                <code className="text-cyan-300 bg-[#05070c] px-2 py-0.5 rounded border border-white/[0.08] font-bold">{elevenLabsVoiceAgentConfig.agentId}</code>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAgentId}
              className="px-2.5 py-1 rounded-lg bg-[#05070c] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            >
              {agentIdCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{agentIdCopied ? 'Copied ID' : 'Copy Agent ID'}</span>
            </button>
            <button
              onClick={triggerElevenLabsWidget}
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:brightness-110 text-white font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Launch Voice Agent</span>
            </button>
          </div>
        </div>
      </div>

      {/* CLINICAL PRESETS SELECTOR */}
      <div className="mb-8">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>Choose a Sports Medicine Encounter Scenario:</span>
          <span className="text-[11px] text-cyan-400 font-mono">4 Pre-Configured Athlete Profiles</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {clinicalPresets.map((p) => {
            const isSelected = selectedPreset.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleSelectPreset(p)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0d1524] border-cyan-400 shadow-[0_5px_20px_rgba(6,182,212,0.15)] ring-1 ring-cyan-400/50'
                    : 'bg-[#080b12]/70 border-white/[0.06] hover:border-white/[0.12] text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold text-cyan-400">{p.athlete}</span>
                  <span className="text-slate-500 text-[10px] font-mono">{p.rom}</span>
                </div>
                <div className="font-bold text-sm text-slate-200 truncate">{p.name}</div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">{p.sport}</div>
                <div className="mt-2 text-[10px] inline-block px-2 py-0.5 rounded bg-[#05070c] border border-white/[0.08] text-emerald-400 font-mono">
                  {p.stageName}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN DUAL-PANEL SIMULATOR */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: AUDIO WAVEFORM & LIVE TRANSCRIPT */}
        <div className="lg:col-span-5 bg-[#0a0e18]/95 rounded-2xl border border-white/[0.08] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6 backdrop-blur-xl">
          
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/25 shadow-inner">
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Ambient Voice Ingestion</h3>
                <div className="text-[11px] text-slate-400">ElevenLabs Agent ID: <span className="font-mono text-purple-300">agent_7301...</span></div>
              </div>
            </div>

            {/* THREE-WAY INGESTION MODE TOGGLE */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#05070c] border border-white/[0.08] text-[11px]">
              <button
                onClick={() => setInputMode('elevenlabs')}
                className={`px-2.5 py-1 rounded font-medium transition-all cursor-pointer flex items-center gap-1 ${
                  inputMode === 'elevenlabs' ? 'bg-purple-600 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Headphones className="w-3 h-3" />
                <span>ElevenLabs</span>
              </button>
              <button
                onClick={() => setInputMode('simulation')}
                className={`px-2.5 py-1 rounded font-medium transition-all cursor-pointer ${
                  inputMode === 'simulation' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Simulation
              </button>
              <button
                onClick={() => setInputMode('mic')}
                className={`px-2.5 py-1 rounded font-medium transition-all cursor-pointer ${
                  inputMode === 'mic' ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Live Mic
              </button>
            </div>
          </div>

          {/* AUDIO WAVEFORM CANVAS */}
          <div className="bg-[#05070c] rounded-xl p-4 border border-white/[0.06] space-y-3 shadow-inner">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isRecording || isPlayingVoice ? 'bg-red-500 animate-ping' : 'bg-slate-600'}`} />
                <span className={isRecording ? 'text-emerald-400 font-bold' : isPlayingVoice ? 'text-purple-400 font-bold' : 'text-slate-400'}>
                  {isPlayingVoice 
                    ? 'ELEVENLABS VOICE READING SOAP NOTE...' 
                    : isRecording 
                      ? (inputMode === 'mic' ? 'LIVE MIC LISTENING...' : inputMode === 'elevenlabs' ? 'ELEVENLABS AGENT CAPTURING...' : 'STREAMING CLINICAL AUDIO...') 
                      : 'IDLE / READY TO RECORD'}
                </span>
              </div>
              <span className="text-cyan-400 font-semibold">{isRecording ? `${recordingProgress}% BUFFER` : '<250ms LATENCY'}</span>
            </div>

            <canvas
              ref={canvasRef}
              width={380}
              height={70}
              className="w-full h-18 bg-[#030508] rounded-lg border border-white/[0.04]"
            />
          </div>

          {/* RECORDING & VOICE CONTROL BUTTONS */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleScribe}
              className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer ${
                isRecording
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20 animate-pulse'
                  : inputMode === 'elevenlabs'
                    ? 'bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 text-white hover:brightness-110 shadow-[0_0_25px_rgba(168,85,247,0.3)]'
                    : 'bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(6,182,212,0.3)]'
              }`}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isRecording ? 'Stop Ambient Capture & Process' : inputMode === 'elevenlabs' ? 'Talk with ElevenLabs Agent' : 'Start Ambient Voice Scribe'}</span>
            </button>

            <button
              onClick={() => {
                setLiveTranscript('');
                setRecordingProgress(0);
                setIsRecording(false);
                stopVoicePlayback();
              }}
              title="Reset Audio Buffer"
              className="p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] hover:border-white/[0.15] text-slate-400 hover:text-slate-200 cursor-pointer transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* ELEVENLABS SUGGESTED VOICE PROMPT SHORTCUTS */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-purple-400">
                <MessageSquare className="w-3.5 h-3.5" />
                Quick ElevenLabs Clinical Dictations
              </span>
              <span className="text-[10px] text-slate-500 font-mono">1-Click Test</span>
            </div>
            <div className="space-y-1.5">
              {elevenLabsVoiceAgentConfig.suggestedVoiceQueries.slice(0, 2).map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyVoiceQuery(query)}
                  className="w-full p-2 rounded-lg bg-[#05070c] hover:bg-[#0c101c] border border-white/[0.06] hover:border-purple-500/40 text-left text-[11px] text-slate-300 hover:text-white transition-all cursor-pointer line-clamp-2 leading-relaxed"
                >
                  <span className="text-purple-400 font-bold mr-1">"</span>
                  {query}
                  <span className="text-purple-400 font-bold ml-1">"</span>
                </button>
              ))}
            </div>
          </div>

          {/* REAL-TIME VOICE TRANSCRIPT STREAM */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                Raw Clinician Audio Transcription
              </span>
              <span className="text-[11px] text-slate-500 font-mono">ElevenLabs / zapAI</span>
            </div>
            
            <textarea
              value={liveTranscript || (isRecording ? 'Capturing speech...' : selectedPreset.transcript)}
              onChange={(e) => setLiveTranscript(e.target.value)}
              placeholder="Live clinician voice transcript will appear here, or type your own sports rehab exam notes to process..."
              className="w-full h-32 p-3.5 rounded-xl bg-[#05070c] border border-white/[0.08] text-slate-200 text-xs font-mono leading-relaxed focus:outline-none focus:border-cyan-500 transition-all resize-none shadow-inner"
            />

            <div className="flex justify-between items-center text-[11px] text-slate-500 pt-1">
              <span>You can freely edit or test custom voice text above</span>
              <button
                onClick={() => generateSoapForText(liveTranscript || selectedPreset.transcript, selectedPreset)}
                disabled={isGeneratingSoap}
                className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer transition-all"
              >
                <Sparkles className="w-3 h-3" />
                <span>Re-structure with AI</span>
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: STRUCTURED SOAP NOTE & BILLING DISPATCH */}
        <div className="lg:col-span-7 bg-[#0a0e18]/95 rounded-2xl border border-cyan-500/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6 backdrop-blur-xl">
          
          {/* TABS HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#05070c] border border-white/[0.08]">
              <button
                onClick={() => setActiveOutputTab('soap')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeOutputTab === 'soap'
                    ? 'bg-cyan-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>SOAP Note</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('billing')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeOutputTab === 'billing'
                    ? 'bg-cyan-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>CPT / ICD-10</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('dataverse')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeOutputTab === 'dataverse'
                    ? 'bg-cyan-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>Dataverse JSON</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('fhir')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeOutputTab === 'fhir'
                    ? 'bg-cyan-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>FHIR R4</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleVoicePlayback}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  isPlayingVoice
                    ? 'bg-purple-600 text-white border-purple-400 animate-pulse'
                    : 'bg-[#05070c] hover:bg-purple-950/50 border-purple-500/40 text-purple-300'
                }`}
                title="Dictate note with voice synthesis"
              >
                {isPlayingVoice ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlayingVoice ? 'Stop Audio' : 'Listen with Voice'}</span>
              </button>

              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {apiSource}
              </span>

              <button
                onClick={handleCopyNote}
                className="px-2.5 py-1 rounded bg-[#05070c] hover:bg-[#0e1422] border border-white/[0.08] text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copied ? 'Copied!' : 'Copy Note'}</span>
              </button>
            </div>
          </div>

          {/* TAB CONTENT 1: STRUCTURED SOAP NOTE */}
          {activeOutputTab === 'soap' && (
            <div className="space-y-4">
              
              {/* SUBJECTIVE */}
              <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-[10px] font-mono font-bold">S</span>
                    Subjective Assessment
                  </span>
                  <span className="text-[11px] text-slate-400">Athlete Reported</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {soapData?.subjective || 'Processing subjective notes...'}
                </p>
              </div>

              {/* OBJECTIVE */}
              <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-[10px] font-mono font-bold">O</span>
                    Objective Clinical Measurements
                  </span>
                  <span className="text-[11px] text-emerald-400 font-mono">ROM: {selectedPreset.rom} | Asym: {selectedPreset.asymmetry}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {soapData?.objective || 'Processing objective measurements...'}
                </p>
              </div>

              {/* ASSESSMENT */}
              <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-[10px] font-mono font-bold">A</span>
                    Assessment &amp; Stage Clearance
                  </span>
                  <span className="text-[11px] text-purple-400 font-semibold">{selectedPreset.stageName}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {soapData?.assessment || 'Processing clinical assessment...'}
                </p>
              </div>

              {/* PLAN */}
              <div className="p-4 rounded-xl bg-[#060910] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-[10px] font-mono font-bold">P</span>
                    Plan &amp; Power Automate Billing Flows
                  </span>
                  <span className="text-[11px] text-slate-400">Dispatched to Dataverse</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {soapData?.plan || 'Processing care plan...'}
                </p>
              </div>

            </div>
          )}

          {/* TAB CONTENT 2: BILLING & CPT CODES */}
          {activeOutputTab === 'billing' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06]">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Auto-Extracted CPT Billing Codes (Power Automate Triggers)
                </div>
                <div className="space-y-2">
                  {soapData?.cptCodes.map((c, i) => (
                    <div key={i} className="p-3 rounded-lg bg-[#090d16] border border-white/[0.06] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold text-xs border border-cyan-500/30">
                          CPT {c.code}
                        </span>
                        <div>
                          <div className="font-semibold text-xs text-white">{c.description}</div>
                          <div className="text-[11px] text-slate-400">15-minute timed unit based on ambient voice verification</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-xs">
                          {c.units} Units
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#05070c] border border-white/[0.06] space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Associated ICD-10 Clinical Diagnosis
                </div>
                <div className="p-3 rounded-lg bg-[#090d16] border border-white/[0.06] font-mono text-xs text-purple-300">
                  {soapData?.icd10 || 'M23.22 - Derangement of meniscus due to old tear or injury, right knee'}
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT 3: DATAVERSE ENTITY SCHEMA */}
          {activeOutputTab === 'dataverse' && (
            <div className="bg-[#05070c] rounded-xl p-4 border border-white/[0.06] font-mono text-xs text-slate-300 overflow-x-auto shadow-inner">
              <pre className="text-emerald-400 leading-relaxed">
{JSON.stringify({
  "@odata.context": "https://kinematicops.crm.dynamics.com/api/data/v9.2/$metadata#kops_athlete_encounters",
  "kops_athlete_id": "PT-8092",
  "kops_athlete_name": selectedPreset.athlete,
  "kops_injury_protocol": selectedPreset.injury,
  "kops_current_stage": selectedPreset.stageName,
  "kops_rom_flexion": selectedPreset.rom,
  "kops_asymmetry_pct": selectedPreset.asymmetry,
  "kops_cpt_units_json": soapData?.cptCodes,
  "kops_icd10_code": soapData?.icd10,
  "kops_soap_subjective": soapData?.subjective?.slice(0, 100) + '...',
  "kops_soap_objective": soapData?.objective?.slice(0, 100) + '...',
  "kops_elevenlabs_agent_id": elevenLabsVoiceAgentConfig.agentId,
  "kops_power_automate_dispatched": true,
  "kops_hipaa_encryption": "AES-256-GCM"
}, null, 2)}
              </pre>
            </div>
          )}

          {/* TAB CONTENT 4: FHIR R4 RESOURCE */}
          {activeOutputTab === 'fhir' && (
            <div className="bg-[#05070c] rounded-xl p-4 border border-white/[0.06] font-mono text-xs text-slate-300 overflow-x-auto shadow-inner">
              <pre className="text-cyan-300 leading-relaxed">
{JSON.stringify({
  "resourceType": "DiagnosticReport",
  "id": "kinematic-ops-enc-8092",
  "status": "final",
  "category": [{ "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v2-0074", "code": "PT", "display": "Physical Therapy" }] }],
  "code": { "coding": [{ "system": "http://loinc.org", "code": "11506-3", "display": "Progress Note" }] },
  "subject": { "reference": `Patient/${selectedPreset.athlete.replace(/\s+/g, '-').toLowerCase()}` },
  "effectiveDateTime": new Date().toISOString(),
  "performer": [{ "display": `KinematicOps ElevenLabs Ambient Scribe (${elevenLabsVoiceAgentConfig.agentId})` }],
  "conclusion": soapData?.assessment,
  "presentedForm": [{ "contentType": "text/plain", "title": "SOAP Note Document" }]
}, null, 2)}
              </pre>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
