# Prompt library

One file per model task. Each has:

- **Header** — `promptVersion`, `clinicalRulesVersion` it was authored against, `model`,
  `response_format`.
- **System** — fenced block, pasted verbatim into the `system` message.
- **User template** — fenced block with `{{placeholders}}` the caller fills.
- **Output contract** — the JSON schema (or markdown shape) the model must return.

## Placeholder sources (Copilot Studio, Phase 6)

| Placeholder | Bound to |
|-------------|----------|
| `{{transcript}}` | `Topic.Transcript` (from the encounter form / speech input) |
| `{{athleteName}}` | `kops_athletemaster.kops_fullname` |
| `{{injuryType}}` | `kops_athletemaster.kops_primarydx` |
| `{{phase}}` | `kops_clinicalencounter.kops_protocolphase` label |
| `{{gateJson}}` | the matching `kops_rtpprotocolgate` row as JSON |
| `{{encounterJson}}` | selected `kops_clinicalencounter` columns as JSON |
| `{{telemetryJson}}` | recent `kops_biomechanicaltelemetry` rows as JSON |
| `{{timedMinutes}}`, `{{unitsClaimed}}` | encounter billing fields |

## Sync rule

If `../../clinical-rules/clinical-rules.json` `version` changes, re-check every
prompt's embedded rule text (8-minute table, gate thresholds, CPT list) and bump
`promptVersion` + `clinicalRulesVersion` in the header.

## Files
- `soap-generate.md`
- `rtp-triage.md`
- `cpt-audit.md`
- `surgeon-digest.md`
