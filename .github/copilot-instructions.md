# KinematicOps GitHub Copilot & Azure AI System Instructions

## Architecture Core
- **Frontend**: React 18+ (Vite), TypeScript, Tailwind CSS, Lucide React icons.
- **Backend**: Node.js + Express (`server.ts`) with `@google/genai` and Azure OpenAI connectors.
- **Dataverse Entity Conventions**: Always use `kops_` prefix for custom Dataverse entities (`kops_athlete_master`, `kops_clinical_encounter`, `kops_biomechanical_telemetry`, `kops_cpt_billing_item`, `kops_wearable_telemetry`).
- **Clinical Rules**:
  - Timed physical medicine codes (97110, 97112, 97530, 97140) strictly follow the CMS 8-minute rule (1u: 8-22m, 2u: 23-37m, 3u: 38-52m, 4u: 53-67m).
  - Return-to-Play stage gates require bilateral force deficit < 10% on VALD ForceDecks CMJ before Phase 4 clearance.
  - Ambient voice transcripts must be parsed into SOAP format with ICD-10 justification and Power Automate webhooks.
  - All telemetry data maps to FHIR R4 resources (`Patient`, `Encounter`, `Observation`, `ChargeItem`).
