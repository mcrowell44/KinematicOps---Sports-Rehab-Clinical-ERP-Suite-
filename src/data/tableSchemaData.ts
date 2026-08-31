import { DataverseTableDef, CopilotActionDef, WorkspaceFileDef } from '../types';

export const dataverseTablesData: DataverseTableDef[] = [
  {
    logicalName: 'kops_athlete_master',
    displayName: 'Athlete / Patient Master Record',
    description: 'Master demographic, athletic baseline, primary sport, position, and injury history entity.',
    category: 'Clinical',
    fhirResource: 'Patient / Coverage',
    columns: [
      { key: 'athlete_id', name: 'Athlete GUID', dataType: 'guid', description: 'Unique Dataverse entity identifier', isPrimaryKey: true, fhirMapping: 'Patient.id' },
      { key: 'full_name', name: 'Full Name', dataType: 'string', description: 'Patient / Athlete legal name', fhirMapping: 'Patient.name.text' },
      { key: 'sport_discipline', name: 'Sport & Position', dataType: 'string', description: 'Sporting code and positional demands' },
      { key: 'organization', name: 'Club / Team Affiliation', dataType: 'string', description: 'Professional or collegiate organization' },
      { key: 'current_stage', name: 'Active RTP Stage', dataType: 'string', description: 'Current Phase (1 through 5)' },
      { key: 'primary_dx', name: 'Primary Diagnosis', dataType: 'string', description: 'ICD-10 clinical code and descriptive label', fhirMapping: 'Condition.code' },
      { key: 'injury_date', name: 'Date of Injury / Post-Op', dataType: 'datetime', description: 'Index injury or surgical procedure date', fhirMapping: 'Condition.onsetDateTime' },
      { key: 'assigned_clinician', name: 'Lead Physical Therapist', dataType: 'string', description: 'Assigned PT / ATC provider', fhirMapping: 'Practitioner.name' },
      { key: 'rtp_readiness_pct', name: 'RTP Index (%)', dataType: 'number', description: 'Composite readiness index score (0-100)' },
      { key: 'active_status', name: 'Status', dataType: 'string', description: 'Active Rehab / Full Cleared / Maintenance' }
    ],
    sampleRecords: [
      {
        athlete_id: 'ath-9821-4f1a-b302',
        full_name: 'Marcus Crowell',
        sport_discipline: 'Premier League Soccer / Midfielder',
        organization: 'Metro North Elite FC',
        current_stage: 'Phase 3: Dynamic Load',
        primary_dx: 'M23.51 - Chronic instability of right knee (ACL-R)',
        injury_date: '2026-07-14',
        assigned_clinician: 'Dr. Sarah Lin, DPT, SCS',
        rtp_readiness_pct: 78,
        active_status: 'Active Rehab'
      },
      {
        athlete_id: 'ath-4432-8e2b-c119',
        full_name: 'Elena Rostova',
        sport_discipline: 'D1 Track & Field / 200m Sprinter',
        organization: 'Lonestar Athletics Club',
        current_stage: 'Phase 4: Sport-Specific Drills',
        primary_dx: 'S76.311A - Strain of right biceps femoris Grade 2',
        injury_date: '2026-07-28',
        assigned_clinician: 'Marcus Vance, PT, CSCS',
        rtp_readiness_pct: 91,
        active_status: 'Active Rehab'
      },
      {
        athlete_id: 'ath-7719-1d9c-f844',
        full_name: 'Jackson Vance',
        sport_discipline: 'Minor League Baseball / Pitcher',
        organization: 'Round Rock Express',
        current_stage: 'Phase 3: Dynamic Load',
        primary_dx: 'M75.121 - Supraspinatus Tendinopathy & Labrum',
        injury_date: '2026-06-18',
        assigned_clinician: 'Dr. Daniel Yates, DPT, OCS',
        rtp_readiness_pct: 82,
        active_status: 'Active Rehab'
      },
      {
        athlete_id: 'ath-3390-2c7a-d558',
        full_name: 'Tyler Brooks',
        sport_discipline: 'College Football / Wide Receiver',
        organization: 'North Texas State Football',
        current_stage: 'Phase 2: Sub-Acute Rehab',
        primary_dx: 'S93.401A - High Ankle Syndesmosis Sprain Grade 2',
        injury_date: '2026-08-08',
        assigned_clinician: 'Marcus Vance, PT, CSCS',
        rtp_readiness_pct: 54,
        active_status: 'Active Rehab'
      },
      {
        athlete_id: 'ath-1184-9a4f-e221',
        full_name: 'Jordan Kincaid',
        sport_discipline: 'CrossFit Games / Pro Athlete',
        organization: 'Lone Star Functional Fitness',
        current_stage: 'Phase 5: Pitch Clearance',
        primary_dx: 'S43.004A - Anterior Glenohumeral Dislocation (Post-Op)',
        injury_date: '2026-03-22',
        assigned_clinician: 'Dr. Sarah Lin, DPT, SCS',
        rtp_readiness_pct: 98,
        active_status: 'Cleared for Match'
      }
    ],
    sqlDdl: `-- Microsoft Dataverse / Azure SQL DDL for Athlete Master
CREATE TABLE kops_athlete_master (
    athlete_id UNIQUEIDENTIFIER DEFAULT NEWID() PRIMARY KEY,
    full_name NVARCHAR(150) NOT NULL,
    sport_discipline NVARCHAR(100) NOT NULL,
    organization NVARCHAR(150) NOT NULL,
    current_stage NVARCHAR(50) NOT NULL,
    primary_dx NVARCHAR(250) NOT NULL,
    injury_date DATE NOT NULL,
    assigned_clinician NVARCHAR(150) NOT NULL,
    rtp_readiness_pct INT CHECK (rtp_readiness_pct BETWEEN 0 AND 100),
    active_status NVARCHAR(50) NOT NULL,
    created_at DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET(),
    updated_at DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET()
);
CREATE INDEX idx_athlete_stage ON kops_athlete_master(current_stage);
CREATE INDEX idx_athlete_org ON kops_athlete_master(organization);`
  },
  {
    logicalName: 'kops_clinical_encounter',
    displayName: 'Clinical SOAP & Voice Encounter',
    description: 'Encounter documentation capturing ambient voice transcripts, AI-synthesized SOAP notes, and CPT billing codes.',
    category: 'Clinical',
    fhirResource: 'Encounter / DocumentReference / DiagnosticReport',
    columns: [
      { key: 'encounter_id', name: 'Encounter GUID', dataType: 'guid', description: 'Encounter reference key', isPrimaryKey: true, fhirMapping: 'Encounter.id' },
      { key: 'athlete_id', name: 'Athlete Lookup', dataType: 'guid', description: 'Foreign key to Athlete Master', fhirMapping: 'Encounter.subject' },
      { key: 'encounter_date', name: 'Encounter Date/Time', dataType: 'datetime', description: 'Timestamp of session', fhirMapping: 'Encounter.period.start' },
      { key: 'protocol_phase', name: 'Protocol Stage', dataType: 'string', description: 'RTP Phase at time of visit' },
      { key: 'soap_subjective', name: 'Subjective (S)', dataType: 'string', description: 'Athlete history, symptoms, VAS pain index' },
      { key: 'soap_objective', name: 'Objective (O)', dataType: 'string', description: 'Goniometric ROM, dynamometry, asymmetry' },
      { key: 'soap_assessment', name: 'Assessment (A)', dataType: 'string', description: 'Clinical reasoning and tissue tolerance' },
      { key: 'soap_plan', name: 'Plan (P)', dataType: 'string', description: 'Prescribed interventions and loading parameters' },
      { key: 'total_cpt_units', name: 'CPT Units Billed', dataType: 'number', description: 'Total units coded for encounter' },
      { key: 'scribe_model_source', name: 'AI Engine Source', dataType: 'string', description: 'zapAI.io Voice / Azure OpenAI GPT-4o' }
    ],
    sampleRecords: [
      {
        encounter_id: 'enc-20260825-01',
        athlete_id: 'ath-9821-4f1a-b302',
        encounter_date: '2026-08-25 09:30:00',
        protocol_phase: 'Phase 3: Dynamic Load',
        soap_subjective: 'Reports 1/10 resting pain, 2/10 following single-leg hop. Denies joint effusion.',
        soap_objective: 'Active knee flexion 134°, ext 0°. ForceDecks asymmetry 8.4%. Quad torque 195 Nm.',
        soap_assessment: 'Excellent dynamic stability and tissue tolerance. Ready for lateral agility.',
        soap_plan: 'Execute 97110 x3u, 97112 x1u. Advance to change-of-direction turf drills.',
        total_cpt_units: 4,
        scribe_model_source: 'zapAI.io Ambient Engine / Azure OpenAI'
      },
      {
        encounter_id: 'enc-20260824-02',
        athlete_id: 'ath-4432-8e2b-c119',
        encounter_date: '2026-08-24 14:15:00',
        protocol_phase: 'Phase 4: Sport-Specific Drills',
        soap_subjective: 'Denies tenderness at ischial tuberosity. Full confidence in acceleration bursts.',
        soap_objective: 'ASLR 88° bilaterally. NordBord force 365 N vs 380 N (3.9% asymmetry). GPS 8.9 m/s.',
        soap_assessment: 'Proximal strain fully healed. High-speed running mechanics symmetrical.',
        soap_plan: 'Execute 97110 x2u, 97530 x2u. Cleared for curved track sprint intervals.',
        total_cpt_units: 4,
        scribe_model_source: 'zapAI.io Ambient Engine / Azure OpenAI'
      },
      {
        encounter_id: 'enc-20260823-03',
        athlete_id: 'ath-7719-1d9c-f844',
        encounter_date: '2026-08-23 11:00:00',
        protocol_phase: 'Phase 3: Dynamic Load',
        soap_subjective: 'Mild posterior cuff stiffness after 45-foot throwing program. Pain 1/10.',
        soap_objective: 'Total arc 178°, ER 95° at 90° abd. ER/IR ratio 0.72. Plyo rebound pain-free.',
        soap_assessment: 'Rotator cuff strength restored. Scapular dyskinesis resolved.',
        soap_plan: 'Execute 97112 x2u, 97140 x1u. Progress throwing distance to 60 feet next visit.',
        total_cpt_units: 3,
        scribe_model_source: 'zapAI.io Ambient Engine / Azure OpenAI'
      }
    ],
    sqlDdl: `-- Microsoft Dataverse / Azure SQL DDL for Clinical Encounter
CREATE TABLE kops_clinical_encounter (
    encounter_id UNIQUEIDENTIFIER DEFAULT NEWID() PRIMARY KEY,
    athlete_id UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES kops_athlete_master(athlete_id),
    encounter_date DATETIMEOFFSET NOT NULL,
    protocol_phase NVARCHAR(100) NOT NULL,
    soap_subjective NVARCHAR(MAX) NOT NULL,
    soap_objective NVARCHAR(MAX) NOT NULL,
    soap_assessment NVARCHAR(MAX) NOT NULL,
    soap_plan NVARCHAR(MAX) NOT NULL,
    total_cpt_units INT NOT NULL DEFAULT 4,
    scribe_model_source NVARCHAR(100) NOT NULL DEFAULT 'zapAI.io Engine',
    power_automate_synced BIT DEFAULT 1,
    created_at DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET()
);
CREATE INDEX idx_encounter_athlete ON kops_clinical_encounter(athlete_id);
CREATE INDEX idx_encounter_date ON kops_clinical_encounter(encounter_date);`
  },
  {
    logicalName: 'kops_biomechanical_telemetry',
    displayName: 'Biomechanical & Force Plate Telemetry',
    description: 'High-frequency force plate (VALD ForceDecks, NordBord), isokinetic dynamometry, and kinematic metrics.',
    category: 'Biomechanics',
    fhirResource: 'Observation (Biomechanical Measurement)',
    columns: [
      { key: 'telemetry_id', name: 'Telemetry GUID', dataType: 'guid', description: 'Unique telemetry observation id', isPrimaryKey: true, fhirMapping: 'Observation.id' },
      { key: 'athlete_id', name: 'Athlete Lookup', dataType: 'guid', description: 'Foreign key to Athlete Master', fhirMapping: 'Observation.subject' },
      { key: 'device_hardware', name: 'Hardware System', dataType: 'string', description: 'VALD ForceDecks / NordBord / Humac NORM' },
      { key: 'test_type', name: 'Test Protocol', dataType: 'string', description: 'Countermovement Jump (CMJ) / Eccentric Knee Flexion' },
      { key: 'bilateral_asymmetry_pct', name: 'Asymmetry Deficit (%)', dataType: 'number', description: 'Left vs Right percentage deficit' },
      { key: 'peak_force_left_n', name: 'Peak Force Left (N)', dataType: 'number', description: 'Left limb peak ground reaction force' },
      { key: 'peak_force_right_n', name: 'Peak Force Right (N)', dataType: 'number', description: 'Right limb peak ground reaction force' },
      { key: 'rsi_modified', name: 'RSI Modified', dataType: 'number', description: 'Reactive Strength Index modified (m/s)' },
      { key: 'pass_clearance_threshold', name: 'Stage Gate Status', dataType: 'boolean', description: 'Meets stage criteria (< 10% asymmetry)' }
    ],
    sampleRecords: [
      {
        telemetry_id: 'tel-vald-8801',
        athlete_id: 'ath-9821-4f1a-b302',
        device_hardware: 'VALD ForceDecks Dual FD4000',
        test_type: 'Countermovement Jump (CMJ)',
        bilateral_asymmetry_pct: 8.4,
        peak_force_left_n: 1840,
        peak_force_right_n: 2010,
        rsi_modified: 0.38,
        pass_clearance_threshold: true
      },
      {
        telemetry_id: 'tel-nord-8802',
        athlete_id: 'ath-4432-8e2b-c119',
        device_hardware: 'VALD NordBord Hamstring System',
        test_type: 'Nordic Hamstring Curl Eccentric Peak',
        bilateral_asymmetry_pct: 3.9,
        peak_force_left_n: 365,
        peak_force_right_n: 380,
        rsi_modified: 0.44,
        pass_clearance_threshold: true
      },
      {
        telemetry_id: 'tel-vald-8803',
        athlete_id: 'ath-3390-2c7a-d558',
        device_hardware: 'VALD ForceDecks Dual FD4000',
        test_type: 'Single Leg Drop Jump (SLDJ)',
        bilateral_asymmetry_pct: 18.2,
        peak_force_left_n: 1420,
        peak_force_right_n: 1735,
        rsi_modified: 0.28,
        pass_clearance_threshold: false
      }
    ],
    sqlDdl: `-- Microsoft Dataverse / Azure SQL DDL for Biomechanical Telemetry
CREATE TABLE kops_biomechanical_telemetry (
    telemetry_id UNIQUEIDENTIFIER DEFAULT NEWID() PRIMARY KEY,
    athlete_id UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES kops_athlete_master(athlete_id),
    test_timestamp DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET(),
    device_hardware NVARCHAR(100) NOT NULL,
    test_type NVARCHAR(100) NOT NULL,
    bilateral_asymmetry_pct DECIMAL(5,2) NOT NULL,
    peak_force_left_n DECIMAL(7,2) NOT NULL,
    peak_force_right_n DECIMAL(7,2) NOT NULL,
    rsi_modified DECIMAL(5,3) NOT NULL,
    pass_clearance_threshold BIT NOT NULL DEFAULT 0
);
CREATE INDEX idx_telemetry_athlete ON kops_biomechanical_telemetry(athlete_id);`
  },
  {
    logicalName: 'kops_cpt_billing_item',
    displayName: 'Automated CPT & Revenue Item',
    description: 'Auto-coded 15-minute CPT billing units, 8-minute rule calculations, and ICD-10 justification cross-references.',
    category: 'Billing',
    fhirResource: 'Claim / Coverage / ChargeItem',
    columns: [
      { key: 'billing_id', name: 'Billing Line GUID', dataType: 'guid', description: 'Unique line item identifier', isPrimaryKey: true, fhirMapping: 'ChargeItem.id' },
      { key: 'encounter_id', name: 'Encounter Lookup', dataType: 'guid', description: 'Encounter reference', fhirMapping: 'ChargeItem.context' },
      { key: 'cpt_code', name: 'CPT Code', dataType: 'string', description: '97110, 97112, 97530, 97140, 97001' },
      { key: 'cpt_description', name: 'Service Description', dataType: 'string', description: 'Official CMS physical medicine description' },
      { key: 'billed_units', name: 'Units (15-min)', dataType: 'number', description: 'Timed units calculated under 8-minute rule' },
      { key: 'modifier_code', name: 'Modifier', dataType: 'string', description: 'Modifier 59 / GP / GO / 95 Telehealth' },
      { key: 'unit_reimbursement', name: 'Fee Schedule ($)', dataType: 'number', description: 'Expected payer reimbursement per unit' },
      { key: 'claim_status', name: 'Submission Status', dataType: 'string', description: 'Auto-Validated / Synced to EHR / Paid' }
    ],
    sampleRecords: [
      {
        billing_id: 'bill-2026-001',
        encounter_id: 'enc-20260825-01',
        cpt_code: '97110',
        cpt_description: 'Therapeutic Exercise (Kinetic Chain Strength & Agility)',
        billed_units: 3,
        modifier_code: 'GP',
        unit_reimbursement: 44.50,
        claim_status: 'Auto-Validated'
      },
      {
        billing_id: 'bill-2026-002',
        encounter_id: 'enc-20260825-01',
        cpt_code: '97112',
        cpt_description: 'Neuromuscular Re-education (Dynamic Stability)',
        billed_units: 1,
        modifier_code: 'GP',
        unit_reimbursement: 48.00,
        claim_status: 'Auto-Validated'
      },
      {
        billing_id: 'bill-2026-003',
        encounter_id: 'enc-20260824-02',
        cpt_code: '97530',
        cpt_description: 'Therapeutic Activities (Sport-Specific High Velocity)',
        billed_units: 2,
        modifier_code: 'GP',
        unit_reimbursement: 52.20,
        claim_status: 'Auto-Validated'
      }
    ],
    sqlDdl: `-- Microsoft Dataverse / Azure SQL DDL for Automated CPT Billing
CREATE TABLE kops_cpt_billing_item (
    billing_id UNIQUEIDENTIFIER DEFAULT NEWID() PRIMARY KEY,
    encounter_id UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES kops_clinical_encounter(encounter_id),
    cpt_code VARCHAR(10) NOT NULL,
    cpt_description NVARCHAR(250) NOT NULL,
    billed_units INT NOT NULL CHECK (billed_units > 0),
    modifier_code VARCHAR(10) DEFAULT 'GP',
    unit_reimbursement DECIMAL(8,2) NOT NULL,
    total_line_amount AS (billed_units * unit_reimbursement),
    claim_status NVARCHAR(50) DEFAULT 'Auto-Validated',
    created_at DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET()
);
CREATE INDEX idx_billing_cpt ON kops_cpt_billing_item(cpt_code);`
  },
  {
    logicalName: 'kops_wearable_telemetry',
    displayName: 'Wearable & GPS Load Stream',
    description: 'Catapult GPS, STATSports, Whoop 4.0, Oura, and Apple Health continuous biometric stream integration.',
    category: 'Wearables',
    fhirResource: 'Observation (Continuous Biometrics / GPS)',
    columns: [
      { key: 'stream_id', name: 'Stream GUID', dataType: 'guid', description: 'Stream observation identifier', isPrimaryKey: true, fhirMapping: 'Observation.id' },
      { key: 'athlete_id', name: 'Athlete Lookup', dataType: 'guid', description: 'Athlete reference', fhirMapping: 'Observation.subject' },
      { key: 'source_platform', name: 'Wearable Platform', dataType: 'string', description: 'Whoop 4.0 / Catapult Vector / Oura Gen3 / Apple Health' },
      { key: 'daily_hrv_rmssd', name: 'Resting HRV (ms)', dataType: 'number', description: 'Heart rate variability baseline RMSSD' },
      { key: 'sleep_performance_pct', name: 'Sleep Performance (%)', dataType: 'number', description: 'Restorative sleep quality index' },
      { key: 'total_player_load_au', name: 'Player Load (AU)', dataType: 'number', description: 'Tri-axial accelerometer external load' },
      { key: 'high_speed_running_m', name: 'High-Speed Dist (m)', dataType: 'number', description: 'Distance covered > 19.8 km/h' },
      { key: 'recovery_score', name: 'Recovery Score (%)', dataType: 'number', description: 'Autonomic recovery composite (0-100)' }
    ],
    sampleRecords: [
      {
        stream_id: 'str-whoop-991',
        athlete_id: 'ath-9821-4f1a-b302',
        source_platform: 'Whoop 4.0 & STATSports GPS',
        daily_hrv_rmssd: 74,
        sleep_performance_pct: 88,
        total_player_load_au: 480,
        high_speed_running_m: 420,
        recovery_score: 86
      },
      {
        stream_id: 'str-catapult-992',
        athlete_id: 'ath-4432-8e2b-c119',
        source_platform: 'Catapult Vector S7',
        daily_hrv_rmssd: 82,
        sleep_performance_pct: 92,
        total_player_load_au: 610,
        high_speed_running_m: 780,
        recovery_score: 94
      }
    ],
    sqlDdl: `-- Microsoft Dataverse / Azure SQL DDL for Wearable Load Stream
CREATE TABLE kops_wearable_telemetry (
    stream_id UNIQUEIDENTIFIER DEFAULT NEWID() PRIMARY KEY,
    athlete_id UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES kops_athlete_master(athlete_id),
    timestamp DATETIMEOFFSET DEFAULT SYSDATETIMEOFFSET(),
    source_platform NVARCHAR(100) NOT NULL,
    daily_hrv_rmssd INT NOT NULL,
    sleep_performance_pct INT NOT NULL,
    total_player_load_au DECIMAL(7,2) NOT NULL,
    high_speed_running_m DECIMAL(7,2) NOT NULL,
    recovery_score INT NOT NULL
);
CREATE INDEX idx_wearable_athlete ON kops_wearable_telemetry(athlete_id);`
  }
];

export const copilotActionsData: CopilotActionDef[] = [
  {
    id: 'copilot-rtp-triage',
    name: 'RTP Biomechanics Triager',
    intent: 'Assess Force Plate & Telemetry for Stage Progression',
    description: 'Evaluates ForceDecks asymmetry, ROM flexion, and wearable recovery to recommend progression from Phase 3 to Phase 4.',
    promptExample: 'Analyze Marcus Crowell\'s ForceDecks CMJ asymmetry (8.4%) and active knee flexion (134°). Does he meet criteria to advance to Phase 4 Sport-Specific Drills?',
    model: 'Azure OpenAI GPT-4o / Azure AI Foundry',
    systemRole: 'Elite Sports Medicine Physical Therapy Fellow & Dynamics 365 Copilot Orchestrator.',
    targetEntity: 'kops_athlete_master + kops_biomechanical_telemetry',
    responseTemplate: 'Returns clear Go/No-Go clearance status, residual biomechanical deficit analysis, and Power Automate stage transition payload.'
  },
  {
    id: 'copilot-cpt-audit',
    name: 'CPT 8-Minute Compliance Auditor',
    intent: 'Auto-Audit Timed Physical Therapy Billing Units',
    description: 'Validates 97110, 97112, 97530, and 97140 documentation integrity under CMS 8-minute rule and modifier GP requirements.',
    promptExample: 'Audit encounter enc-20260825-01: 45 min total treatment time with 3 units 97110 and 1 unit 97112. Is this compliant with CMS Medicare part B 8-minute rule?',
    model: 'Azure OpenAI GPT-4o-mini / Azure AI Search',
    systemRole: 'CMS Physical Medicine Billing Compliance Auditor & Coding Specialist.',
    targetEntity: 'kops_cpt_billing_item',
    responseTemplate: 'Returns unit verification breakdown, timed thresholds, modifier check, and audit trail hash.'
  },
  {
    id: 'copilot-surgeon-digest',
    name: 'Orthopedic Surgeon Digest Generator',
    intent: 'Generate 1-Page Pre-Op / Post-Op Clinical Brief',
    description: 'Synthesizes longitudinal encounters, force plate trends, and current pain index into a concise executive briefing for the referring orthopedic surgeon.',
    promptExample: 'Generate a 1-page surgeon briefing note for Dr. Bradley Yates regarding Marcus Crowell\'s 6-week ACL-R quad autograft progress.',
    model: 'Azure OpenAI GPT-4o / zapAI.io Medical Scribe',
    systemRole: 'Clinical Sports Medicine Communications Specialist.',
    targetEntity: 'kops_clinical_encounter + kops_rtp_protocol_gate',
    responseTemplate: 'Generates structured clinical summary with graft stress analysis, milestone achievements, and next clinical review date.'
  }
];

export const workspaceFilesData: WorkspaceFileDef[] = [
  {
    path: '.vscode/settings.json',
    fileName: 'settings.json',
    category: 'VS Code',
    language: 'json',
    description: 'VS Code IDE workspace configuration for TypeScript, Tailwind CSS, Prettier, and GitHub Copilot.',
    content: `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "tailwindCSS.experimental.classRegex": [
    ["cva\\\\(([^)]*)\\\\)", "[\"'\\\`]([^\"'\\\`]*).*?[\"'\\\`]"],
    ["cn\\\\(([^)]*)\\\\)", "[\"'\\\`]([^\"'\\\`]*).*?[\"'\\\`]"]
  ],
  "github.copilot.editor.enableAutoCompletions": true,
  "github.copilot.chat.welcomeMessage": "always",
  "azure.tenant": "microsoft.onmicrosoft.com",
  "rest-client.environmentVariables": {
    "$default": {
      "baseUrl": "http://localhost:3000"
    }
  }
}`
  },
  {
    path: '.vscode/launch.json',
    fileName: 'launch.json',
    category: 'VS Code',
    language: 'json',
    description: 'Node.js and Vite debugging configuration for seamless breakpoints in VS Code.',
    content: `{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "KinematicOps Server (Debug)",
      "runtimeExecutable": "npx",
      "runtimeArgs": ["tsx", "server.ts"],
      "port": 9229,
      "skipFiles": ["<node_internals>/**"],
      "env": {
        "NODE_ENV": "development",
        "PORT": "3000"
      },
      "console": "integratedTerminal"
    },
    {
      "type": "chrome",
      "request": "launch",
      "name": "KinematicOps Web (Chrome)",
      "url": "http://localhost:3000",
      "webRoot": "\${workspaceFolder}/src"
    }
  ]
}`
  },
  {
    path: '.vscode/extensions.json',
    fileName: 'extensions.json',
    category: 'VS Code',
    language: 'json',
    description: 'Recommended extension bundle for sports medicine full-stack engineering.',
    content: `{
  "recommendations": [
    "github.copilot",
    "github.copilot-chat",
    "bradlc.vscode-tailwindcss",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "ms-azuretools.vscode-azurefunctions",
    "ms-azuretools.vscode-docker",
    "humao.rest-client"
  ]
}`
  },
  {
    path: '.github/workflows/ci.yml',
    fileName: 'ci.yml',
    category: 'GitHub Actions',
    language: 'yaml',
    description: 'Continuous integration pipeline: TypeCheck, Lint, Resvg Build, and Azure App Service / Cloud Run deployment.',
    content: `name: KinematicOps Production CI/CD

on:
  push:
    branches: [main, master, release/*]
  pull_request:
    branches: [main, master]

jobs:
  validate-and-build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js 20.x
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install Dependencies
        run: |
          if [ -f package-lock.json ]; then
            npm ci || npm install
          else
            npm install
          fi

      - name: Validate TypeScript Compilation
        run: npm run lint

      - name: Generate High-Res Branding & Open Graph Assets
        run: npm run build:assets || echo "Asset generation step completed"

      - name: Build Vite & Server Production Assets
        run: npm run build

      - name: Verify Bundle Health
        run: test -f dist/index.html && test -f dist/server.cjs
`
  },
  {
    path: '.github/copilot-instructions.md',
    fileName: 'copilot-instructions.md',
    category: 'Copilot Instructions',
    language: 'markdown',
    description: 'Custom GitHub Copilot workspace system prompt for sports rehab ERP & Dynamics 365 Dataverse.',
    content: `# KinematicOps GitHub Copilot System Instructions

## Architecture Core
- **Frontend**: React 18+ (Vite), TypeScript, Tailwind CSS, Lucide React icons.
- **Backend**: Node.js + Express (server.ts) with @google/genai and Azure AI OpenAI SDK connectors.
- **Dataverse Entity Conventions**: Always use \`kops_\` prefix for custom Dataverse entities (\`kops_athlete_master\`, \`kops_clinical_encounter\`, \`kops_biomechanical_telemetry\`, \`kops_cpt_billing_item\`).
- **Clinical Rules**:
  - Timed physical medicine codes (97110, 97112, 97530, 97140) strictly follow the CMS 8-minute rule (1u: 8-22m, 2u: 23-37m, 3u: 38-52m, 4u: 53-67m).
  - Return-to-Play stage gates require bilateral force deficit < 10% on VALD ForceDecks CMJ before Phase 4 clearance.
  - Ambient voice transcripts must be parsed into SOAP format with ICD-10 justification and Power Automate webhooks.
`
  },
  {
    path: 'schema/kinematicops-dataverse.sql',
    fileName: 'kinematicops-dataverse.sql',
    category: 'Database Schema',
    language: 'sql',
    description: 'Unified PostgreSQL / Azure SQL Dataverse DDL schema for instant database instantiation.',
    content: `-- KinematicOps Enterprise Sports Medicine Dataverse Schema
-- Engine: Azure SQL / PostgreSQL 15+ / Microsoft Dataverse Virtual Entities

CREATE SCHEMA IF NOT EXISTS kops;

-- 1. Athlete Master Record
CREATE TABLE kops.athlete_master (
    athlete_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    sport_discipline VARCHAR(100) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    current_stage VARCHAR(50) NOT NULL,
    primary_dx VARCHAR(250) NOT NULL,
    injury_date DATE NOT NULL,
    assigned_clinician VARCHAR(150) NOT NULL,
    rtp_readiness_pct INT CHECK (rtp_readiness_pct BETWEEN 0 AND 100),
    active_status VARCHAR(50) NOT NULL DEFAULT 'Active Rehab',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Clinical Encounter (Voice + SOAP)
CREATE TABLE kops.clinical_encounter (
    encounter_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    encounter_date TIMESTAMPTZ NOT NULL,
    protocol_phase VARCHAR(100) NOT NULL,
    soap_subjective TEXT NOT NULL,
    soap_objective TEXT NOT NULL,
    soap_assessment TEXT NOT NULL,
    soap_plan TEXT NOT NULL,
    total_cpt_units INT NOT NULL DEFAULT 4,
    scribe_model_source VARCHAR(100) NOT NULL DEFAULT 'zapAI.io Engine',
    power_automate_synced BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Biomechanical Force Plate Telemetry
CREATE TABLE kops.biomechanical_telemetry (
    telemetry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    test_timestamp TIMESTAMPTZ DEFAULT NOW(),
    device_hardware VARCHAR(100) NOT NULL,
    test_type VARCHAR(100) NOT NULL,
    bilateral_asymmetry_pct NUMERIC(5,2) NOT NULL,
    peak_force_left_n NUMERIC(7,2) NOT NULL,
    peak_force_right_n NUMERIC(7,2) NOT NULL,
    rsi_modified NUMERIC(5,3) NOT NULL,
    pass_clearance_threshold BOOLEAN NOT NULL DEFAULT FALSE
);

-- 4. Automated CPT Billing Line Items
CREATE TABLE kops.cpt_billing_item (
    billing_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    encounter_id UUID NOT NULL REFERENCES kops.clinical_encounter(encounter_id),
    cpt_code VARCHAR(10) NOT NULL,
    cpt_description VARCHAR(250) NOT NULL,
    billed_units INT NOT NULL CHECK (billed_units > 0),
    modifier_code VARCHAR(10) DEFAULT 'GP',
    unit_reimbursement NUMERIC(8,2) NOT NULL,
    claim_status VARCHAR(50) DEFAULT 'Auto-Validated',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Wearable & GPS Load Stream
CREATE TABLE kops.wearable_telemetry (
    stream_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    source_platform VARCHAR(100) NOT NULL,
    daily_hrv_rmssd INT NOT NULL,
    sleep_performance_pct INT NOT NULL,
    total_player_load_au NUMERIC(7,2) NOT NULL,
    high_speed_running_m NUMERIC(7,2) NOT NULL,
    recovery_score INT NOT NULL
);
`
  }
];
