# Copilot + topics — `KinematicOps Clinical Copilot`

Build after `azure-openai-connector.md`. Every topic follows the same shape:
**collect inputs → build system+user text from the matching `../azure-openai/prompts/`
file → call `ChatCompletion` → parse `choices[0].message.content` → write Dataverse /
call a flow → summarise in chat.**

---

## 1. Create the copilot

Copilot Studio → **Create → New copilot** → skip the generative wizard → name
**KinematicOps Clinical Copilot**, language en-US, environment = your KinematicOps env.

**Settings:**
- **Generative AI** → orchestration **Classic** (deterministic topic routing) or
  **Generative** (let it pick topics) — start Classic for predictability.
- **Security → Authentication** → *Microsoft Entra ID* / "only in Teams and Power Apps".
- **Knowledge** → turn **off** web search. (Optional: add
  `../clinical-rules/clinical-rules.json` as an uploaded file so generative answers
  cite the rule set.)
- **Generative AI → Moderation** → High.

**Connections:** add a connection reference to the `KinematicOps Azure OpenAI`
connector and to **Microsoft Dataverse**.

**Global variables:**
| Variable | Type | Set from |
|----------|------|----------|
| `Global.EncounterId` | string | passed in when launched from the form (see §7) |
| `Global.AthleteId` | string | looked up from the encounter |
| `Global.ApiVersion` | string | `2024-10-21` |
| `Global.Deployment` | string | `kops-gpt4o` |

---

## 2. Topic — **Ambient SOAP Scribe**

**Trigger phrases:** "generate the SOAP note", "scribe this session", "write up the encounter".

Steps:
1. **Question** → "Paste or dictate the session transcript" → save to `Topic.Transcript`
   (allow speech input). If `Global.EncounterId` is set, first **Dataverse → Get row**
   `kops_clinicalencounter` and pre-fill from `kops_transcript` if present.
2. **Dataverse → Get row** `kops_clinicalencounter` (`Global.EncounterId`) → get
   `_kops_athlete_value`, `kops_protocolphase`, `kops_totaltimedminutes`.
   **Get row** `kops_athletemaster` → `kops_fullname`, `kops_primarydx`.
3. **Set variable `SystemText`** = the *System* block from
   `../azure-openai/prompts/soap-generate.md` (paste verbatim).
   **Set variable `UserText`** = that file's *User template* with:
   `{{transcript}}`→`Topic.Transcript`, `{{athleteName}}`→athlete name,
   `{{injuryType}}`→`kops_primarydx`, `{{phase}}`→`kops_protocolphase` label,
   `{{timedMinutes}}`→`kops_totaltimedminutes` (or "").
4. **Action → `ChatCompletion`**: deployment `Global.Deployment`, api-version
   `Global.ApiVersion`, messages `[{system:SystemText},{user:UserText}]`,
   `response_format` = json_object, temperature 0.2, max_tokens 1400.
5. **Parse value** → `Topic.Soap` = `Parse JSON(outputs.choices[0].message.content)`
   against the *Output contract* schema in the prompt file.
6. **Dataverse → Update row** `kops_clinicalencounter` (`Global.EncounterId`):
   `kops_soapsubjective … kops_soapplan`, `kops_icd10`, `kops_asymmetrypct`,
   `kops_romdegrees`, `kops_rtpscore`, `kops_clearancestatus`,
   `kops_totaltimedminutes`, `kops_totalcptunits`, `kops_cptcompliant`,
   `kops_scribemodelsource` = `"Copilot Studio / Azure OpenAI gpt-4o"` — all from
   `Topic.Soap.dataversePayload`.
7. **Call an action → flow** `KOPS - CPT Auto-Billing & 8-Minute Audit` with
   `EncounterId = Global.EncounterId` (creates the CPT lines from the plan).
8. **Message**: echo S/O/A/P headers + "CPT: {totalCptUnits}u, 8-min compliant:
   {cptCompliant}. ICD-10 {icd10}. RTP {rtpScore} — {clearanceStatus}." + "Review and
   save the form."

## 3. Topic — **RTP Triage**

**Trigger phrases:** "can this athlete advance", "RTP triage", "does he meet the gate".

1. Resolve `Global.AthleteId` (from encounter or a **Question** with a Dataverse
   record picker on `kops_athletemaster`).
2. **Get row** `kops_athletemaster` → `kops_currentstage`, `kops_primarydx`,
   `kops_fullname`.
   Compute `PhaseNo = int(kops_currentstage) - 100000000`.
3. **List rows** `kops_rtpprotocolgate` filter `kops_phasenumber eq {PhaseNo}` →
   `GateJson` = first row as JSON.
4. **List rows** `kops_biomechanicaltelemetry` filter
   `_kops_athlete_value eq {AthleteId}`, order `kops_testtimestamp desc`, top 5 →
   `TelemetryJson`.
5. **List rows** `kops_clinicalencounter` same athlete, top 1 desc → `EncounterJson`
   (ROM, pain, assessment).
6. Build `SystemText` / `UserText` from `../azure-openai/prompts/rtp-triage.md`.
7. **`ChatCompletion`** (temp 0.1, json_object) → **Parse JSON** → `Topic.Triage`.
8. **Message**: `summary` + a table of `gateEvaluation` + `recommendations`.
   If `Topic.Triage.dataverseAction.operation == "Update"` →
   **Adaptive card** with a "Advance stage" button that calls **flow 03's** manual
   entry (or just tells the clinician flow 03 will fire on the next test).
   *Do not* write `kops_currentstage` here.

## 4. Topic — **CPT Audit**

**Trigger phrases:** "audit the billing", "check the 8-minute rule", "are my units compliant".

1. Resolve `Global.EncounterId`.
2. **Get row** `kops_clinicalencounter` → `kops_totaltimedminutes`,
   `kops_totalcptunits`, `kops_encountername`, athlete name.
3. **List rows** `kops_cptbillingitem` filter `_kops_encounter_value eq {EncounterId}`
   → build `claimedLinesJson` `[{code,units,minutes?}]`.
4. Build text from `../azure-openai/prompts/cpt-audit.md` (temp 0.0, json_object).
5. **`ChatCompletion`** → **Parse JSON** → `Topic.Audit`.
6. **Dataverse → Update row** `kops_clinicalencounter`: `kops_cptcompliant =
   Topic.Audit.compliant`, `kops_totalcptunits = Topic.Audit.computedTotalUnits`.
7. If `Topic.Audit.issues` non-empty → **Call flow 02** to re-reconcile the lines,
   then message the issues + the corrected split. Else message "Compliant — {units}u,
   {rulesApplied}."

## 5. Topic — **Surgeon Digest**

**Trigger phrases:** "generate the surgeon briefing", "digest for Dr", "referring MD summary".

1. Resolve `Global.AthleteId`. **Get row** `kops_athletemaster` (name, dx, org,
   injury date, phase, `kops_rtpreadinesspct`, `kops_assignedclinician`).
2. **Question**: "Referring surgeon name?" → `Topic.SurgeonName`.
3. **List rows**: last 5 `kops_clinicalencounter`, last 8 `kops_biomechanicaltelemetry`,
   last 7d `kops_wearabletelemetry` → JSON vars.
4. Build text from `../azure-openai/prompts/surgeon-digest.md` — **`response_format`
   omitted** (markdown), temp 0.3, max_tokens 900.
5. **`ChatCompletion`** → `Topic.Digest` = `choices[0].message.content` (plain markdown).
6. **Message** the digest. Then **Adaptive card**: "Email to surgeon" button →
   **Send email (V2)** via the Outlook connection to
   `Environment variable kops_SurgeonNotifyEmail`, subject
   `[KinematicOps] RTP Briefing — {athlete}`, body `Topic.Digest`. Optionally
   **Add row** to `kops_clinicalencounter` Notes/Attachments.

---

## 6. Publish

**Publish** the copilot. In **Channels**, enable **Microsoft Teams** and
**Power Apps** (needed for the form embed).

## 7. Embed in the Encounter form

Model-driven app → Encounter form → the blank **"Ambient Capture"** section:
- Add component → **Copilot** (a.k.a. *Copilot control* / *AI Copilot*).
- Bind to **KinematicOps Clinical Copilot**.
- Pass form context: set the control's input so `Global.EncounterId` =
  the form's record id, `Global.AthleteId` = `kops_athlete` id. (Use the control's
  *"Send context variables"* / custom parameters.)
- Save & publish the app.

Clinician flow: open encounter → dictate into the transcript / Copilot pane → "generate
the SOAP note" → review populated fields → save. Flows 01/02 fire on save.

## Test matrix

| Topic | Input | Expect |
|-------|-------|--------|
| SOAP Scribe | `ENC-00001` transcript | 4 SOAP fields + ICD `M23.51` + asymmetry 8.4% + 4 units compliant |
| RTP Triage | Marcus, Phase 3 | gate ≤10% → pass; recommends Phase 4; no stage write |
| CPT Audit | `ENC-00003` | compliant, 3 units, 97112×2 / 97140×1, modifier 59 flagged |
| Surgeon Digest | Marcus, "Dr. Yates" | <300-word markdown briefing; email button works |
