# Flow 02 — `KOPS - CPT Auto-Billing & 8-Minute Audit`

Build this **first** (flow 01 references it as a child flow).

Ports `server.ts → buildClinicalFallback` CPT logic + the CMS 8-minute rule into a
Dataverse-native flow.

---

## Trigger

**Either** (recommended: both, via two triggers is not allowed — pick instant + make
flow 01 call it):

- **Instant / child flow**: trigger **"When a flow step calls this flow"** (a.k.a.
  *Manually trigger a flow* → set as child in Solution settings). Input:
  `EncounterId` (text, a `kops_clinicalencounter` GUID).
- For standalone manual runs, also add a button on the Encounter form (Phase 3) that
  runs this flow with the current record id.

## Inputs

| Name | Type | Source |
|------|------|--------|
| `EncounterId` | string | caller |

## Steps

### 1. Get encounter
**Dataverse → Get a row by ID** · Table `kops_clinicalencounter` · Row ID `@{triggerBody()?['EncounterId']}`.
Select columns: `kops_transcript, kops_soapplan, kops_totaltimedminutes, kops_totalcptunits, _kops_athlete_value`.

### 2. Load rule constants
**Compose `EightMinuteTable`** = `@{json(parameters('kops_EightMinuteTable (kops_EightMinuteTable)'))}`
**Compose `CptCatalog`** = `@{json(parameters('kops_CptCatalog (kops_CptCatalog)'))}`

### 3. Determine timed minutes
- **Condition `HasMinutes`**: `kops_totaltimedminutes` is not null AND `> 0`.
  - **If yes** → `TimedMinutes` = `kops_totaltimedminutes`.
  - **If no** → derive from plan text. **Compose `PlanText`** = `toLower(coalesce(outputs('Get_encounter')?['body/kops_soapplan'], outputs('Get_encounter')?['body/kops_transcript'], ''))`.
    Then `TimedMinutes` = `mul(coalesce(outputs('Get_encounter')?['body/kops_totalcptunits'], 4), 15)` minus `7` (mid-window fallback, mirrors BR-3).

### 4. Total units from the 8-minute table
**Filter array** on `EightMinuteTable` where
`item()?['minInclusive'] <= TimedMinutes` **and** `item()?['maxInclusive'] >= TimedMinutes`.
**Compose `TotalUnits`** = `first(body('Filter_array'))?['units']` — if empty (< 8 min),
set `TotalUnits = 0` and `Compliant = false`; else `Compliant = true`.

### 5. Detect CPT codes present
For each entry in `CptCatalog`:
- **Condition**: does `PlanText` (or transcript) contain the code OR any
  `triggerKeywords` (use `contains()` in an `or(...)` expression).
- Collect matched `{code, description, defaultUnits, unitReimbursementUsd}` into
  array `MatchedCodes` (append to array variable).
- **If `MatchedCodes` empty** → set it to `cptFallbackWhenNoneDetected`
  (97110×3, 97112×1) — pull descriptions/rates from `CptCatalog` by code.

### 6. Distribute units across matched codes
- `SumDefault` = sum of `defaultUnits` across `MatchedCodes`.
- For each matched code: `allocatedUnits = if(SumDefault == 0, 0, round(TotalUnits * defaultUnits / SumDefault))`.
- Fix rounding drift: add/subtract 1 unit on the largest-share code so
  `sum(allocatedUnits) == TotalUnits`.

### 7. Reconcile `kops_cptbillingitem` rows
**List rows** `kops_cptbillingitem` where `_kops_encounter_value eq EncounterId`.
- **Delete** existing lines whose `kops_cptcode` is not in `MatchedCodes`
  (avoid orphans when the plan changes).
- For each matched code:
  - If a line with that `kops_cptcode` exists → **Update a row**: `kops_billedunits = allocatedUnits`, `kops_unitreimbursement = unitReimbursementUsd`, `kops_cptdescription`, `kops_modifiercode = GP` (or `59` when both `97140` and (`97530` or `97110`) present).
  - Else → **Add a row**: same fields + `kops_encounter@odata.bind = /kops_clinicalencounters(EncounterId)`, `kops_claimstatus = Auto-Validated`.

### 8. Stamp the encounter
**Update a row** `kops_clinicalencounter` (`EncounterId`):
- `kops_totaltimedminutes = TimedMinutes`
- `kops_totalcptunits = TotalUnits`
- `kops_cptcompliant = Compliant`
- `kops_powerautomatesynced = true`
- `kops_scribemodelsource` — leave as set by the scribe.

### 9. Respond (child-flow output)
`Compliant` (bool), `TotalUnits` (int), `RulesApplied` = `"CMS 8-minute rule, Modifier GP"`,
`LineCount` (int).

---

## Key expressions

```
# minutes → unit row
first(filter(json(parameters('kops_EightMinuteTable (kops_EightMinuteTable)')),
  x => and(lessOrEquals(x.minInclusive, variables('TimedMinutes')),
           greaterOrEquals(x.maxInclusive, variables('TimedMinutes')))))?['units']

# keyword hit for a code
contains(variables('PlanText'), item()?['code'])
or  greater(length(intersection(
      split(variables('PlanText'), ' '),
      item()?['triggerKeywords'])), 0)
```

## Test

| Encounter | Timed min | Expect |
|-----------|-----------|--------|
| `ENC-00001` Marcus | 60 | TotalUnits 4, compliant; 97110×3, 97112×1 |
| `ENC-00002` Elena | 60 | TotalUnits 4, compliant; 97110×2, 97530×2 |
| `ENC-00003` Jackson | 45 | TotalUnits 3, compliant; 97112×2, 97140×1 (modifier 59 on 97140) |
| new, minutes = 5 | 5 | TotalUnits 0, **compliant = false**, no lines created |

## Done when
- [ ] Set as a **child flow** in Solution → this flow → *Details → This is a child flow*
- [ ] All 4 test cases pass
- [ ] Re-running on the same encounter updates (not duplicates) lines
