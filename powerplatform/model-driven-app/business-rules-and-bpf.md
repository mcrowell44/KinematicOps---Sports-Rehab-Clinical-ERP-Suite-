# Business rules + the Patient-to-Pitch Business Process Flow

Build these in the `KinematicOps` solution after the forms exist.

---

## A. Business rules

### BR-1 — Athlete: status follows RTP index
Table `kops_athletemaster`. Scope: **All forms**.
- **If** `kops_rtpreadinesspct` `>=` 98 **and** `kops_currentstage` = *Phase 5: Pitch Clearance*
  → **Set** `kops_activestatus` = *Cleared for Match*.
- **Else if** `kops_rtpreadinesspct` `<` 60
  → **Set** `kops_activestatus` = *Sub-Acute*.
- **Else** → **Set** `kops_activestatus` = *Active Rehab*.

### BR-2 — Encounter: require transcript or SOAP before save
Table `kops_clinicalencounter`. Scope: **Entity** (server-side).
- **If** `kops_transcript` is null **and** `kops_soapsubjective` is null
  → **Show error message** on `kops_transcript`: *"Capture a voice transcript or enter the SOAP subjective before saving."*

### BR-3 — Encounter: default timed minutes from units
Table `kops_clinicalencounter`. Scope: **All forms**.
- **If** `kops_totaltimedminutes` is null **and** `kops_totalcptunits` is not null
  → **Set** `kops_totaltimedminutes` = `kops_totalcptunits * 15 - 7`
  (puts it mid-window; the CPT flow re-computes authoritatively).

### BR-4 — CPT line: block zero units
Table `kops_cptbillingitem`. Scope: **Entity**.
- **If** `kops_billedunits` `<=` 0
  → **Show error message** on `kops_billedunits`: *"Billed units must be at least 1 under the 8-minute rule."*

### BR-5 — Telemetry: auto-set stage-gate pass
Table `kops_biomechanicaltelemetry`. Scope: **All forms**.
- **If** `kops_bilateralasymmetrypct` `<` 10 → **Set** `kops_passclearancethreshold` = *Yes*.
- **Else** → **Set** `kops_passclearancethreshold` = *No*.

> Keep the 10% here in sync with `clinical-rules.json → rtpProtocol.clearanceGateAsymmetryMaxPct`.
> Per-phase gates (5% for Phase 4 etc.) are enforced by the RTP flow, not this rule.

---

## B. Business Process Flow — "Patient-to-Pitch" (`kops_patienttopitch`)

Solution → **New → Automation → Process → Business Process Flow**.
Primary table: `kops_athletemaster`. One stage per RTP phase; each stage's data step
points at the current **encounter**/**telemetry** the clinician is working.

| Stage | Stage category | Steps (fields shown) | Advance criteria (from `clinical-rules.json`) |
|-------|----------------|----------------------|----------------------------------------------|
| **1 · Acute Management** | Qualify | `kops_primarydx`, `kops_injurydate`, `kops_assignedclinician` | ROM flexion ≥ 90°, effusion controlled |
| **2 · Sub-Acute Rehab** | Develop | `kops_rtpreadinesspct`, latest asymmetry | asymmetry < 20%, ROM ≥ 120° |
| **3 · Dynamic Load** | Develop | latest CMJ asymmetry, `kops_rtpreadinesspct` | asymmetry < 10%, ROM ≥ 130°, RSImod ≥ 0.35 |
| **4 · Sport-Specific Drills** | Propose | ACL-RSI score, GPS max velocity | asymmetry < 5%, RSImod ≥ 0.42, ACL-RSI ≥ 80 |
| **5 · Pitch Clearance** | Close | MD sign-off checkbox, final clearance date | asymmetry < 3%, ROM ≥ 140°, **MD sign-off = Yes** |

- Enable **"As a step, allow users to move back"** = on for stages 2–4 (regression happens).
- On entering stage 5, a workflow step (or the RTP flow) sets
  `kops_athletemaster.kops_currentstage` and `kops_activestatus`.
- The BPF `activestagename` becomes a filterable column — Power BI (Phase 7) groups on it.

### Keeping the BPF stage and `kops_currentstage` in sync
The choice column `kops_currentstage` is the source of truth for reporting; the BPF is
the guided UX. Add **BR-6** (Athlete, All forms):
- **If** BPF `Active Stage` = "Dynamic Load" → **Set** `kops_currentstage` = *Phase 3: Dynamic Load*  … (one branch per stage).

Or drive both from the **RTP stage-gate flow** (Phase 4, flow 03) and leave the BPF
purely visual. Pick one owner — don't let both write `kops_currentstage`.

---

## Done when

- [ ] BR-1 … BR-5 active and tested (change an RTP % → status flips)
- [ ] `kops_patienttopitch` BPF appears on the Athlete form with 5 stages
- [ ] One owner chosen for writing `kops_currentstage` (BPF+BR-6, or flow 03)
