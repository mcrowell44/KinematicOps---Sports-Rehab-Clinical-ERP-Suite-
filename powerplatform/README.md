# KinematicOps on Microsoft Power Platform — Build Runbook

This folder turns the KinematicOps prototype (React marketing + simulator site in the
repo root) into a **functional Power Platform solution**:

- **Microsoft Dataverse** — unified clinical data core (6 tables)
- **Model-driven Power App** — clinician / ops / surgeon experience
- **Power Automate** — billing + return-to-play (RTP) automation
- **Copilot Studio + Azure OpenAI** — ambient SOAP scribe, RTP triage, CPT audit, surgeon digest
- **Power BI** — physician / athletic-director dashboard (`.pbip` project)

You said you currently have **Power BI Pro/PPU only**. Phase 0 below walks through
provisioning everything else at **$0** (Power Platform Developer Plan) or
pay-as-you-go (Azure OpenAI).

---

## 1. Architecture

```
                     ┌────────────────────────────┐
   Clinician  ─────►  │  Model-driven Power App     │
   (browser/tablet)   │  + embedded Copilot Studio  │
                     └─────────────┬──────────────┘
                                   │ (Dataverse SDK)
                     ┌─────────────▼──────────────┐        ┌───────────────────────┐
                     │      MICROSOFT DATAVERSE    │◄──────►│   Power Automate cloud │
                     │  kops_athletemaster         │        │   flows:               │
                     │  kops_clinicalencounter     │        │   • SOAP sync          │
                     │  kops_biomechanicaltelemetry│        │   • CPT auto-billing   │
                     │  kops_cptbillingitem        │        │   • RTP stage-gate     │
                     │  kops_wearabletelemetry     │        └───────────┬───────────┘
                     │  kops_rtpprotocolgate       │                    │
                     └─────────────┬──────────────┘                    │
                                   │                                    ▼
                     ┌─────────────▼──────────────┐        ┌───────────────────────┐
                     │   Power BI (.pbip)          │        │  Copilot Studio        │
                     │   Dataverse connector       │        │  topics → Azure OpenAI │
                     │   RTP / billing / load KPIs  │        │  (GPT-4o deployment)   │
                     └────────────────────────────┘        └───────────────────────┘
```

## 2. How the current prototype maps to Power Platform

| Prototype (repo root)                         | Becomes on Power Platform |
|-----------------------------------------------|---------------------------|
| `src/data/tableSchemaData.ts`                 | Dataverse tables (`powerplatform/dataverse/`) |
| `server.ts` → `/api/scribe/generate-soap`     | Copilot Studio topic **Ambient SOAP Scribe** → Azure OpenAI prompt `soap-generate` |
| `server.ts` → `/api/copilot/query` (RTP/CPT)  | Copilot Studio topics **RTP Triage**, **CPT Audit** |
| `server.ts` clinical fallback rule engine      | `powerplatform/clinical-rules/clinical-rules.json` — reused by flows, Copilot, and Power BI |
| `AmbientScribeSimulator.tsx`                   | Copilot pane embedded in the encounter form |
| `DataverseCopilotStudio.tsx`                   | The model-driven app itself |
| `PatientToPitchVisualizer.tsx` (5 phases)      | `kops_rtpprotocolgate` rows + Business Process Flow |
| `WearableSyncMatrix.tsx`                       | `kops_wearabletelemetry` + scheduled import flow |
| `RoiCalculator.tsx` / `PricingSection.tsx`     | Stay in the marketing site (out of scope here) |
| `schema/kinematicops-dataverse.sql`           | Reference only — Dataverse tables are built via `dataverse/BUILD-TABLES.md` |
| `schema/kinematicops-fhir.json`               | FHIR mapping preserved as column descriptions + a future Azure Health Data Services export |

## 3. Prerequisites — provision these first

See **`prerequisites/00-provisioning.md`** for click-by-click. Summary:

| # | Thing | Cost | Notes |
|---|-------|------|-------|
| 1 | Power Platform **Developer Plan** environment with Dataverse | Free | 3 environments per person; full Dataverse |
| 2 | A **publisher** with prefix `kops` in that environment | Free | All schema names below assume prefix `kops` |
| 3 | An **unmanaged solution** `KinematicOps` (`kops_KinematicOps`) | Free | Everything is authored inside it |
| 4 | **Azure subscription** + **Azure OpenAI** resource, GPT-4o deployment | PAYG (~$0.005/1K in) | Requires access form; ~1 business day |
| 5 | **Copilot Studio** trial/license | 30-day trial | Or Copilot Studio pay-as-you-go meter |
| 6 | **Power BI** workspace (you have this) | Have it | Publish target for the `.pbip` |
| 7 | Optional tooling: **Power Platform CLI (`pac`)**, **Power BI Desktop** | Free | `pac` optional; the runbooks are portal-first |

## 4. Build order

1. **`dataverse/BUILD-TABLES.md`** — create the 6 tables + relationships + choices + keys.
2. **`dataverse/sample-data/README.md`** — import the seed CSVs (order matters).
3. **`model-driven-app/BUILD-APP.md`** + `business-rules-and-bpf.md` — forms, views, site map, 5 business rules, Patient-to-Pitch BPF.
4. **`power-automate/README.md`** → `flow-02` then `flow-01` then `flow-03` — SOAP sync, CPT auto-billing + 8-min audit, RTP stage-gate advance.
5. **`azure-openai/README.md`** — deploy GPT-4o (Bicep in `main.bicep`), load `prompts/` library.
6. **`copilot-studio/BUILD-COPILOT.md`** → `azure-openai-connector.md` → `copilot-and-topics.md` — copilot + 4 topics + embed in the Encounter form.
7. **`power-bi/BUILD-REPORT.md`** — open `KinematicOps.pbip`, set the `DataverseEnvironmentUrl` parameter, build pages from `PAGES.md`, publish.

## 5. Folder layout

```
powerplatform/
├── README.md                     ← you are here
├── prerequisites/
│   └── 00-provisioning.md
├── clinical-rules/
│   ├── clinical-rules.json        ← single source of truth for CPT / ICD-10 / RTP logic
│   └── README.md
├── dataverse/
│   ├── tables.json               ← machine-readable full schema (6 tables)
│   ├── BUILD-TABLES.md           ← click-by-click portal guide
│   └── sample-data/
│       ├── README.md
│       ├── 1-athletemaster.csv
│       ├── 2-rtpprotocolgate.csv
│       ├── 3-clinicalencounter.csv
│       ├── 4-biomechanicaltelemetry.csv
│       ├── 5-cptbillingitem.csv
│       └── 6-wearabletelemetry.csv
├── model-driven-app/
│   ├── BUILD-APP.md
│   ├── app-definition.json       ← sitemap / forms / views / dashboard
│   └── business-rules-and-bpf.md
├── power-automate/
│   ├── README.md
│   ├── flow-01-encounter-soap-sync.md
│   ├── flow-02-cpt-autobilling.md
│   └── flow-03-rtp-stagegate.md
├── azure-openai/
│   ├── README.md
│   ├── main.bicep
│   ├── .env.example
│   └── prompts/  (soap-generate, rtp-triage, cpt-audit, surgeon-digest)
├── copilot-studio/
│   ├── BUILD-COPILOT.md
│   ├── azure-openai-connector.md
│   └── copilot-and-topics.md
└── power-bi/
    ├── BUILD-REPORT.md
    ├── PAGES.md
    ├── KinematicOps.pbip
    ├── KinematicOps.SemanticModel/   ← TMDL model over Dataverse + all DAX
    └── KinematicOps.Report/          ← 3 pages (add visuals per PAGES.md)
```

## 6. Naming conventions (important)

The prototype uses design names like `kops_athlete_master`. The Power Platform maker
portal **strips extra underscores** from schema names, so the real Dataverse logical
names have none: `kops_athletemaster`. Every artifact in this folder uses the **real
logical names**. The mapping is in `dataverse/tables.json` under `designName`.

## 7. What is and isn't automated

- **Automated / file-based:** all schema specs, the clinical rule set, sample data,
  DAX + the Power BI `.pbip`, Bicep for Azure OpenAI, flow definition JSON, Copilot
  topic YAML, prompt library.
- **Manual (portal) — the runbooks cover every click:** creating the Dataverse
  environment, tables, the model-driven app, publishing Copilot Studio, and the
  Azure OpenAI access request. These cannot be done from this repo.

## 8. Status checklist

- [ ] Phase 0 — Developer environment + publisher `kops` + solution `KinematicOps`
- [ ] Phase 1 — 6 Dataverse tables created
- [ ] Phase 2 — Sample data imported
- [ ] Phase 3 — Model-driven app published
- [ ] Phase 4 — 3 Power Automate flows live
- [ ] Phase 5 — Azure OpenAI GPT-4o deployment reachable
- [ ] Phase 6 — Copilot published + embedded in app
- [ ] Phase 7 — Power BI report published to workspace
