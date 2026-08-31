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
    athlete_name?: string;
    protocol_phase?: string;
    hipaa_status?: string;
    power_automate_triggered?: boolean;
    failover_reason?: string;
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
  phone?: string;
  clinic: string;
  ptCount: string;
  ehr: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}

// Dataverse Entity Table Column Definition
export interface TableColumnDef {
  key: string;
  name: string;
  dataType: 'string' | 'number' | 'boolean' | 'datetime' | 'guid' | 'json' | 'lookup';
  description: string;
  isPrimaryKey?: boolean;
  fhirMapping?: string;
}

// Dataverse Entity Table Definition
export interface DataverseTableDef {
  logicalName: string;
  displayName: string;
  description: string;
  category: 'Clinical' | 'Biomechanics' | 'Billing' | 'RTP & Clearance' | 'Wearables';
  fhirResource: string;
  columns: TableColumnDef[];
  sampleRecords: Record<string, any>[];
  sqlDdl: string;
}

// Copilot Studio Prompt / Action Schema
export interface CopilotActionDef {
  id: string;
  name: string;
  intent: string;
  description: string;
  promptExample: string;
  model: string;
  systemRole: string;
  targetEntity: string;
  responseTemplate: string;
}

// GitHub & VS Code Workspace Configuration
export interface WorkspaceFileDef {
  path: string;
  fileName: string;
  category: 'VS Code' | 'GitHub Actions' | 'Copilot Instructions' | 'Database Schema' | 'Azure AI';
  language: string;
  description: string;
  content: string;
}

// ElevenLabs Conversational Voice Agent
export interface ElevenLabsAgentConfig {
  agentId: string;
  name: string;
  description: string;
  latencyMode: string;
  voiceModel: string;
  language: string;
  suggestedPrompts: string[];
}

