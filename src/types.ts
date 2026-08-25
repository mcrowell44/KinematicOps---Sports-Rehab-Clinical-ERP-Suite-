export interface CptCode {
  code: string;
  description: string;
  units: number;
}

export interface SoapNote {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  cptCodes: CptCode[];
  icd10: string;
  asymmetryPercent?: string;
  romDegrees?: string;
  dataversePayload?: {
    entity: string;
    rtp_score?: number;
    clearance_status?: string;
    encounter_guid?: string;
  };
}

export interface ClinicalPreset {
  id: string;
  name: string;
  athlete: string;
  sport: string;
  injury: string;
  stageName: string;
  audioDuration: number;
  transcript: string;
  rom: string;
  asymmetry: string;
  torque: string;
  cptSuggestion: string[];
}

export interface PipelineStage {
  id: number;
  phaseNumber: string;
  title: string;
  subtitle: string;
  focus: string;
  metrics: string;
  dynamicsSync: string;
  aiStatus: string;
  rtpScore: number;
  forceDecksDeficit: string;
  romFlexion: string;
  wearableMetric: string;
  fhirResource: string;
}

export interface RoiMetrics {
  dailyHoursSavedPerPt: string;
  annualHoursSaved: string;
  annualRevenueUnlocked: string;
  netROI: number;
  timeToPaybackWeeks: number;
}

export interface DemoBookingData {
  name: string;
  email: string;
  clinic: string;
  ptCount: string;
  ehr: string;
  preferredDate?: string;
  notes?: string;
}
