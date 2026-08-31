# Flow 01 — `KOPS - Encounter SOAP Sync`

Fan-out after the Copilot scribe (Phase 6) writes/updates a `kops_clinicalencounter`.

---

## Trigger

**Dataverse → When a row is added, modified or deleted**
- Change type: **Added or Modified**
- Table: `kops_clinicalencounter`
- Scope: **Organization**
- **Select columns** (fires only on meaningful change):
  `kops_soapassessment,kops_clearancestatus,kops_rtpscore,kops_asymmetrypct,kops_totaltimedminutes,kops_totalcptunits`
- Run-as: **Row owner** (or a service account).

## Steps

### 1. Guard — is there a SOAP note yet?
**Condition**: `kops_soapassessment` is not null.
→ If no, **Terminate** (status: Succeeded). Stops churn on half-saved rows.

### 2. Get athlete
**Get a row by ID** · `kops_athletemaster` · `@{triggerOutputs()?['body/_kops_athlete_value']}`
· columns `kops_currentstage,kops_rtpreadinesspct,kops_assignedclinician,kops_fullname,kops_organization`.

### 3. Roll the athlete RTP index
Only if the encounter carries a fresher score:
**Condition**: `triggerOutputs()?['body/kops_rtpscore']` is not null AND
`> athlete kops_rtpreadinesspct - 25` (sanity band).
→ **Update a row** `kops_athletemaster`:
`kops_rtpreadinesspct = @{triggerOutputs()?['body/kops_rtpscore']}`.
(Athlete BR-1 then re-derives `kops_activestatus`.)

### 4. Call the billing child flow
**Run a child flow** → `KOPS - CPT Auto-Billing & 8-Minute Audit`
with `EncounterId = @{triggerOutputs()?['body/kops_clinicalencounterid']}`.
Capture `Compliant`, `TotalUnits` from the response.

### 5. Surgeon notification on clearance change
**Condition**: `kops_clearancestatus` is not null AND is one of
`Approved for Stage Progression`, `Cleared for Match`.
→ **Get changed properties** (trigger `Filter columns` already limits this) — or track
prior value via a **Compose** on `triggerOutputs()?['body/kops_clearancestatus']` and a
`List rows` on the encounter's audit — simplest: send whenever the current status is a
"good news" value and `kops_rtpscore >= 85`.
→ **Send an email (V2)** to `@{parameters('kops_SurgeonNotifyEmail (kops_SurgeonNotifyEmail)')}`:

```
Subject: [KinematicOps] {athlete kops_fullname} — {kops_clearancestatus} (RTP {kops_rtpscore})

{athlete kops_fullname} ({athlete kops_organization}) — {athlete kops_currentstage}
Encounter {kops_encountername} on {kops_encounterdate}

Assessment:
{kops_soapassessment}

Plan:
{kops_soapplan}

Force-plate asymmetry (parsed): {kops_asymmetrypct}%
CPT: {TotalUnits} units, 8-minute compliant: {Compliant}

— KinematicOps automated digest
```

### 6. (Optional) Teams card to the assigned clinician
**Post card in a chat or channel** → to `athlete kops_assignedclinician` with the same
summary + a deep link to the encounter:
`@{concat(environment().value.properties.linkedEnvironmentMetadata.instanceUrl, '/main.aspx?pagetype=entityrecord&etn=kops_clinicalencounter&id=', triggerOutputs()?['body/kops_clinicalencounterid'])}`

---

## Loop-guard
Step 3 updates `kops_athletemaster`, not the encounter — no self-retrigger.
If you later write back to the encounter here, add a `kops_powerautomatesynced`
check to the trigger filter to avoid recursion.

## Test
1. Open `ENC-00001`, edit `kops_soapassessment`, save.
2. Expect: flow run succeeds; Marcus's `kops_rtpreadinesspct` becomes 78; billing
   child flow runs; if score ≥ 85 no surgeon mail (78 < 85) — bump `kops_rtpscore` to
   90 and re-test to see the mail.

## Done when
- [ ] Trigger column filter set (no run on unrelated edits)
- [ ] Child flow call succeeds and returns compliance
- [ ] Surgeon email renders with real values
- [ ] No infinite retrigger in run history
