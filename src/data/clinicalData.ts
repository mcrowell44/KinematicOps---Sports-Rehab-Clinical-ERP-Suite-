import { ClinicalPreset, PipelineStage } from '../types';

export const clinicalPresets: ClinicalPreset[] = [
  {
    id: 'acl-6wk',
    name: 'ACL-R 6-Wk Post-Op (Knee)',
    athlete: 'Marcus Crowell',
    sport: 'Premier League Soccer / Midfielder',
    injury: 'ACL Reconstruction (Quad Tendon Autograft)',
    stageName: 'Phase 3: Dynamic Load',
    audioDuration: 18,
    transcript: "Athlete Marcus Crowell, 6 weeks post-ACL reconstruction. Reports 1/10 resting pain, 2/10 following single-leg hop testing. Active knee flexion measured at 134 degrees with zero extension lag. Vald ForceDecks countermovement asymmetry down to 8.4%, improved from 14.2% last week. Quad torque peak at 195 Nm on isokinetic dyno. Cleared to advance to Phase 3 Dynamic Movement and lateral agility drills. Recommended CPT 97110 (Therapeutic Exercise) 3 units and CPT 97112 (Neuromuscular Re-education) 1 unit.",
    rom: '134°',
    asymmetry: '8.4%',
    torque: '195 Nm',
    cptSuggestion: ['97110 (3u)', '97112 (1u)']
  },
  {
    id: 'hamstring-sprint',
    name: 'Biceps Femoris Grade 2 (Sprint Rehab)',
    athlete: 'Elena Rostova',
    sport: 'D1 Track & Field / 200m Sprinter',
    injury: 'Proximal Hamstring Musculotendinous Strain',
    stageName: 'Phase 4: Sport-Specific Drills',
    audioDuration: 16,
    transcript: "Athlete Elena Rostova, 4 weeks post Grade 2 proximal biceps femoris strain. Denies focal tenderness upon palpation of ischial tuberosity. Active straight leg raise 88 degrees bilaterally. NordBord eccentric hamstring force measured at 365 N left versus 380 N right, yielding a 3.9% asymmetry. GPS max velocity test achieved 8.9 m/s at 90% target velocity. Ready for full high-speed curved running. Bill CPT 97110 2 units, CPT 97530 2 units.",
    rom: '88° ASLR',
    asymmetry: '3.9%',
    torque: '365 N NordBord',
    cptSuggestion: ['97110 (2u)', '97530 (2u)']
  },
  {
    id: 'rotator-cuff-pitcher',
    name: 'Rotator Cuff & Labrum (Thrower)',
    athlete: 'Jackson Vance',
    sport: 'Minor League Baseball / Starting Pitcher',
    injury: 'Supraspinatus Tendinopathy + Superior Labrum Debridement',
    stageName: 'Phase 3: Dynamic Load',
    audioDuration: 20,
    transcript: "Athlete Jackson Vance, 10 weeks post-arthroscopic shoulder labral debridement. Total shoulder arc of motion at 178 degrees with 95 degrees external rotation at 90 abduction. Handheld dynamometry ER/IR strength ratio is 0.72. Scapular dyskinesis resolved under plyometric ball rebound test. Progressing to interval throwing program Phase 1 at 45 feet. Tag CPT 97112 Neuromuscular Re-ed 2 units, CPT 97140 Manual Therapy 1 unit.",
    rom: '178° Total Arc',
    asymmetry: '4.8%',
    torque: '0.72 ER/IR Ratio',
    cptSuggestion: ['97112 (2u)', '97140 (1u)']
  },
  {
    id: 'ankle-syndesmosis',
    name: 'High Ankle Sprain / Syndesmosis',
    athlete: 'Tyler Brooks',
    sport: 'College Football / Wide Receiver',
    injury: 'Grade 2 Ankle Syndesmotic Ligament Sprain',
    stageName: 'Phase 2: Sub-Acute Rehab',
    audioDuration: 15,
    transcript: "Athlete Tyler Brooks, 21 days post syndesmosis sprain right ankle. Squeeze test negative, external rotation stress test pain-free. Weight-bearing lunge test demonstrates 11 cm knee-to-wall symmetry (contralateral 12 cm). SmartSpeed 505 agility change-of-direction deficit is 6.2%. Initiating linear deceleration loading and sled pushes. Bill CPT 97110 3 units, CPT 97112 1 unit.",
    rom: '11 cm WBLT',
    asymmetry: '6.2%',
    torque: '240 N Dorsiflexion',
    cptSuggestion: ['97110 (3u)', '97112 (1u)']
  }
];

export const pipelineStagesData: PipelineStage[] = [
  {
    id: 0,
    phaseNumber: '01',
    title: 'Phase 1: Acute Management',
    subtitle: 'Inflammation & Passive ROM',
    focus: 'Effusion control, isometric activation, and restoring passive knee extension to 0°.',
    metrics: 'Swelling Grade 1 | Pain 3/10 | Passive Flexion 90° | Extension 0°',
    dynamicsSync: 'Dataverse Entities: Patient Intake, Insurance Pre-Auth, Physician Order, Physical Exam Baseline',
    aiStatus: 'Ambient Voice Scribing active during initial diagnosis and postoperative inspection.',
    rtpScore: 25,
    forceDecksDeficit: '38.5% Deficit',
    romFlexion: '90° Flexion',
    wearableMetric: 'Resting HRV 48 ms | Steps < 3,500/day',
    fhirResource: 'Encounter / Condition / DiagnosticReport'
  },
  {
    id: 1,
    phaseNumber: '02',
    title: 'Phase 2: Sub-Acute Rehab',
    subtitle: 'Strength Baseline & Neuromuscular',
    focus: 'Restoring quad index > 80%, symmetrical gait mechanics, and bilateral squat mechanics.',
    metrics: 'Quad Activation > 80% | Bilateral Deficit < 20% | Active Flexion 120°',
    dynamicsSync: 'Dataverse Entities: Exercise Protocol, CPT 97110/97112 Auto-billing Flows, HEP Compliance',
    aiStatus: 'zapAI.io Auto-tags gait telemetry & daily soreness index into Dataverse record.',
    rtpScore: 52,
    forceDecksDeficit: '18.2% Deficit',
    romFlexion: '120° Flexion',
    wearableMetric: 'Total Daily Load 1,200 AU | Sleep 8.2 hrs',
    fhirResource: 'Observation (Strength) / CarePlan'
  },
  {
    id: 2,
    phaseNumber: '03',
    title: 'Phase 3: Dynamic Load',
    subtitle: 'Agility, Plyometrics & Load Prep',
    focus: 'Reactive decelerations, linear acceleration, jump landing symmetry, and isokinetic testing.',
    metrics: 'VALD ForceDecks Asymmetry 8.4% | Single Leg Hop 92% | Quad Peak Torque 195 Nm',
    dynamicsSync: 'Dataverse Entities: Return-to-Play Index, Wearable Telemetry Sync, Power Automate Trigger',
    aiStatus: 'Catapult/STATSports GPS & Heart Rate API data fused in Dataverse with voice chart note.',
    rtpScore: 78,
    forceDecksDeficit: '8.4% Deficit',
    romFlexion: '134° Flexion',
    wearableMetric: 'Max Sprint 7.8 m/s | Player Load 450 AU',
    fhirResource: 'Observation (VALD Telemetry) / Procedure'
  },
  {
    id: 3,
    phaseNumber: '04',
    title: 'Phase 4: Sport-Specific Drills',
    subtitle: 'High Velocity & Reactive Movement',
    focus: 'Open-field reactive cutting, sport simulation, contact conditioning, and psychological readiness.',
    metrics: 'Max Sprint Velocity 94% Baseline | Acceleration Decel Ratio 1.02 | ACL-RSI Score 84/100',
    dynamicsSync: 'Dataverse Entities: Athletic Performance Report, Head Coach Digest, Surgeon Portal Note',
    aiStatus: 'Auto-generated Coach & Surgeon Dashboard Summary distributed via Power BI Mobile.',
    rtpScore: 91,
    forceDecksDeficit: '4.1% Deficit',
    romFlexion: '138° Flexion',
    wearableMetric: 'High-Speed Running > 650m | GPS 9.2 m/s',
    fhirResource: 'Observation (Catapult GPS) / Questionnaire'
  },
  {
    id: 4,
    phaseNumber: '05',
    title: 'Phase 5: Pitch Clearance',
    subtitle: 'Full Contact & Match Readiness',
    focus: 'Full training participation, zero mechanical deficit, psychological clearance, and match roster sign-off.',
    metrics: 'RTP Score 98/100 | Symmetrical Peak Power | Zero Asymmetry | MD Sign-off Active',
    dynamicsSync: 'Dataverse Entities: Final Clearance Certificate, EHR Sync Completed, Sports Medicine Sign-off',
    aiStatus: 'Automated Physician Clearance Packet generated in 1-click with exportable FHIR bundle.',
    rtpScore: 98,
    forceDecksDeficit: '1.2% Normal',
    romFlexion: '142° Full Symmetrical',
    wearableMetric: 'Full Match Load 100% | 0 Effusion Flare',
    fhirResource: 'CarePlan (Closed) / DiagnosticReport (Final)'
  }
];

export const elevenLabsVoiceAgentConfig = {
  agentId: 'agent_7301khmrgktvecb8chf85h3sb5at',
  name: 'KinematicOps Ambient Clinical Voice Agent',
  voiceEngine: 'ElevenLabs Conversational AI + Ultra-Realistic Voice',
  latency: '<250ms Ultra-Low Latency',
  model: 'eleven_turbo_v2_5 / Conversational Web',
  systemGoal: 'Hands-free sports medicine clinical scribe, goniometric ROM extraction, force asymmetry deficit analysis, and CPT billing unit verification for Microsoft Dynamics 365 Dataverse.',
  suggestedVoiceQueries: [
    "I'm evaluating Marcus Crowell for 6-week post-op ACL reconstruction. ROM is 0 to 134 degrees. VALD ForceDecks jump asymmetry is 8.4%. Bill 3 units 97110 and 1 unit 97112.",
    "Summarize the patient's objective quad peak torque (195 Nm) and check if they qualify for Phase 3 lateral agility clearance.",
    "Audit my CPT 8-minute timed billing units for a 45-minute treatment session.",
    "Does this hamstring strain athlete meet the 90% sprint baseline threshold?"
  ]
};

