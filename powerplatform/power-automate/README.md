# Phase 4 — Power Automate flows

Three cloud flows, all authored **inside the `KinematicOps` solution**
(Solutions → KinematicOps → New → Automation → Cloud flow → Automated).

| # | Flow | Trigger | Purpose |
|---|------|---------|---------|
| 01 | `KOPS - Encounter SOAP Sync` | Dataverse *When a row is added or modified* on `kops_clinicalencounter` | Fan-out after the scribe writes an encounter: stamp athlete RTP index, notify the surgeon on clearance changes, kick flow 02. |
| 02 | `KOPS - CPT Auto-Billing & 8-Minute Audit` | Called by flow 01 (child flow) **or** manual/instant on an encounter | Parse timed minutes → CMS 8-minute unit table → create/refresh `kops_cptbillingitem` rows → set `kops_cptcompliant`. |
| 03 | `KOPS - RTP Stage-Gate Advance` | Dataverse *When a row is added* on `kops_biomechanicaltelemetry` | Evaluate the new test against the athlete's current phase gate in `kops_rtpprotocolgate`; advance `kops_currentstage` + notify if the gate is met. |

## Shared setup

1. **Connections** (create once, reuse): **Microsoft Dataverse**, **Office 365 Outlook**
   (or **Office 365 Users** + Teams for notifications). Use a service account where
   possible so flows don't break when a maker leaves.
2. **Environment variables** (Solution → New → More → Environment variable):
   | Name | Type | Value |
   |------|------|-------|
   | `kops_SurgeonNotifyEmail` | Text | distribution list for referring-MD digests |
   | `kops_ClearanceGateAsymmetryMaxPct` | Decimal | `10` (mirrors `clinical-rules.json`) |
   | `kops_EightMinuteTable` | JSON | paste `cms8MinuteRule.unitThresholdsMinutes` from `../clinical-rules/clinical-rules.json` |
   | `kops_CptCatalog` | JSON | paste `cptCatalog` from `clinical-rules.json` |
3. Keeping logic in env-vars (not hard-coded in the flow) means a `clinical-rules.json`
   bump is a value change, not a flow edit.

## Build order

1. Flow 02 first (flow 01 calls it as a child — the child must exist to be referenced).
2. Then flow 01.
3. Then flow 03 (independent).

Each flow has its own spec file:
- `flow-01-encounter-soap-sync.md`
- `flow-02-cpt-autobilling.md`
- `flow-03-rtp-stagegate.md`

## Testing

Use the imported sample encounters. Recommended smoke test in
`flow-02-cpt-autobilling.md → Test`: run against `ENC-00003` (Jackson Vance, 45 min,
3 units) → expect **compliant = true**, unit split 97112×2 / 97140×1.

## Snapshot to repo (optional)

`pac solution export` (see earlier phases) captures the flow definitions as JSON inside
the solution ZIP. Commit it alongside these specs.
