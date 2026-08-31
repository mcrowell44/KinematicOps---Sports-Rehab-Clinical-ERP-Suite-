# clinical-rules

`clinical-rules.json` is the **single source of truth** for the domain logic that was
previously hard-coded in `server.ts` (`buildClinicalFallback`, the Copilot system
prompt) and `src/data/clinicalData.ts` (`pipelineStagesData`).

## Who consumes it

| Consumer | How |
|----------|-----|
| **Azure OpenAI prompts** (`../azure-openai/prompts/`) | The rule tables are pasted into the system prompt so the model's output is deterministic and audit-safe. Keep the two in sync — the prompt files reference this version number. |
| **Power Automate** — *CPT auto-billing + 8-minute audit* flow | `cms8MinuteRule.unitThresholdsMinutes` and `cptCatalog` are rebuilt as a compose/array in the flow. When you change reimbursement or thresholds here, update the flow's constant. |
| **Power Automate** — *RTP stage-gate advance* flow | `rtpProtocol.phases[].gate` thresholds are the condition checks. |
| **Power BI** (`../power-bi/`) | DAX measures for "8-minute compliant?", "RTP gate met?", and expected reimbursement reference the same numbers. |
| **Model-driven app business rules** | Choice column option sets (`clearanceStatusValues`, `claimStatusValues`) and the phase list come from here. |

## Change process

1. Edit `clinical-rules.json`, bump `version` (semver).
2. Grep the repo for the old version string and update every consumer that pins it.
3. Note the change in `../README.md` §8 and re-test the CPT audit flow with a known encounter.

## Not included (intentionally)

- Full ICD-10 / CPT code sets — only the subset the scribe recognises. Extend
  `icd10KeywordMap` / `cptCatalog` as real clinics onboard.
- Payer-specific fee schedules — `unitReimbursementUsd` is a national-average
  placeholder for modelling only, not for claim submission.
