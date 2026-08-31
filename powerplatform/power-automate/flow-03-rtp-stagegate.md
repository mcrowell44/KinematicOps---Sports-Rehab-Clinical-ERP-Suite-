# Flow 03 — `KOPS - RTP Stage-Gate Advance`

Evaluates a new force-plate test against the athlete's current phase gate
(`kops_rtpprotocolgate`, seeded from `clinical-rules.json → rtpProtocol.phases`) and
advances the athlete when the gate is met.

---

## Trigger

**Dataverse → When a row is added, modified or deleted**
- Change type: **Added or Modified**
- Table: `kops_biomechanicaltelemetry`
- Scope: **Organization**
- Select columns: `kops_bilateralasymmetrypct,kops_rsimodified,_kops_athlete_value,kops_testtype`

## Steps

### 1. Get athlete + current stage
**Get a row by ID** `kops_athletemaster` (`_kops_athlete_value`) · columns
`kops_currentstage,kops_rtpreadinesspct,kops_fullname,kops_assignedclinician,kops_organization`.

### 2. Resolve current gate and next gate
`kops_currentstage` is a choice (100000001..5). **Compose `CurrentPhaseNo`** =
`sub(int(outputs('Get_athlete')?['body/kops_currentstage']), 100000000)`.

**List rows** `kops_rtpprotocolgate`, filter
`kops_phasenumber eq @{outputs('CurrentPhaseNo')}` → `CurrentGate` = `first(...)`.
**List rows** `kops_rtpprotocolgate`, filter
`kops_phasenumber eq @{add(outputs('CurrentPhaseNo'),1)}` → `NextGate` = `first(...)`
(empty when already Phase 5).

### 3. Evaluate the CURRENT gate against the new test
**Compose `GateMet`** (bool) — all must be true:
```
and(
  lessOrEquals(triggerOutputs()?['body/kops_bilateralasymmetrypct'], coalesce(body('CurrentGate')?['kops_maxasymmetrypct'], 100)),
  or(equals(body('CurrentGate')?['kops_minromflexiondeg'], null), true),   /* ROM not on this table; checked in scribe */
  or(equals(coalesce(body('CurrentGate')?['kops_minrsimodified'], 0), 0),
     greaterOrEquals(coalesce(triggerOutputs()?['body/kops_rsimodified'], 0), body('CurrentGate')?['kops_minrsimodified']))
)
```

### 4. Branch
**Condition `Advance?`**: `GateMet` == true AND `NextGate` is not empty AND
`NextGate.kops_requiresmdsignoff` == false.

- **If yes**:
  - **Update `kops_athletemaster`**: `kops_currentstage` = choice value
    `add(100000000, NextGate.kops_phasenumber)`,
    `kops_rtpreadinesspct` = `max(current, NextGate.kops_targetrtpindex - 3)`.
  - **Update the telemetry row**: `kops_passclearancethreshold = true`.
  - **Notify** (email/Teams to `kops_assignedclinician` + `kops_SurgeonNotifyEmail`):
    *"{fullname} cleared {CurrentGate.kops_gatename} → advanced to {NextGate.kops_gatename}. New test {testtype}: asymmetry {value}% (gate ≤ {CurrentGate.kops_maxasymmetrypct}%)."*

- **If no / MD sign-off required**:
  - **Update the telemetry row**: `kops_passclearancethreshold = @{outputs('GateMet')}`.
  - If `GateMet` && `NextGate.kops_requiresmdsignoff` → **email the surgeon** an
    *action-required* clearance request for Phase 5 sign-off (include a link to the
    athlete record).
  - Else (gate not met) → **Teams message** to the clinician: residual deficit
    `value% vs gate CurrentGate.kops_maxasymmetrypct%`, no advance.

### 5. Ownership note
This flow is the **single writer** of `kops_currentstage` (see
`../model-driven-app/business-rules-and-bpf.md §B`). If you instead let the BPF +
BR-6 own it, disable step 4's Update and keep only notifications.

---

## Test

| New telemetry row | Athlete stage before | Expect |
|-------------------|----------------------|--------|
| Marcus, CMJ, asymmetry **8.4%**, RSImod 0.38 | Phase 3 (gate ≤ 10%, RSImod ≥ 0.35) | gate met, next = Phase 4 (no MD sign-off) → **advanced to Phase 4**, notification sent |
| Tyler, SLDJ, asymmetry **18.2%** | Phase 2 (gate ≤ 20%) | gate met for Phase 2 → advance to Phase 3 |
| new: Jordan, asymmetry **2.0%** | Phase 5 (no next gate) | no advance; `kops_passclearancethreshold = true` only |
| new: any athlete Phase 4 → 5, asymmetry 2% | Phase 4 | Phase 5 `requiresmdsignoff = true` → **surgeon action-required email**, no auto-advance |

## Done when
- [ ] Choice ↔ phase-number math verified (100000003 → phase 3)
- [ ] All 4 test cases behave as above
- [ ] Only one flow/BR writes `kops_currentstage`
