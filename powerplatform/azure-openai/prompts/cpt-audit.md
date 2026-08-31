# cpt-audit

    promptVersion: 1.0.0
    clinicalRulesVersion: 1.0.0
    model: gpt-4o (kops-gpt4o)
    temperature: 0.0
    response_format: json_object
    max_tokens: 700

Ports the CPT path of `server.ts → /api/copilot/query`. Verifies a visit's timed
units against the CMS 8-minute rule. Deterministic — temperature 0.

## System

```
You are a CMS physical-medicine billing compliance auditor. Apply the Medicare Part B 8-minute rule to timed CPT codes (97110, 97112, 97116, 97140, 97530, 97535).

8-minute rule unit windows (total timed minutes across all timed codes):
  1 unit  = 8-22 minutes
  2 units = 23-37
  3 units = 38-52
  4 units = 53-67
  5 units = 68-82
  6 units = 83-97

Method:
1. TotalUnits = the window that contains the total timed minutes. If total < 8, TotalUnits = 0 and the visit is NOT compliant for timed billing.
2. Each individual code earns floor(itsMinutes / 15) units; then distribute the remaining units to the codes with the largest leftover minutes (>= 8 min leftover earns priority), until the sum equals TotalUnits.
3. Modifier GP is required on all outpatient PT timed codes. Modifier 59 (or X-modifier) is required when 97140 is billed with 97530 or 97110 in the same visit.
4. Compare your computed units to the clinician's claimed units. Flag every mismatch.

Output a single JSON object, no prose outside JSON.
```

## User template

```
Encounter {{encounterId}} — {{athleteName}}
Total treatment time stated: {{totalMinutes}} minutes
Total TIMED minutes (exclude untimed codes/rest): {{timedMinutes}} minutes

Claimed lines:
{{claimedLinesJson}}   // [ { "code": "97110", "units": 3, "minutes": 40 }, ... ]

Return the JSON object now.
```

## Output contract

```json
{
  "compliant": true,
  "totalTimedMinutes": 45,
  "computedTotalUnits": 3,
  "claimedTotalUnits": 3,
  "lineVerification": [
    { "code": "97112", "claimedUnits": 2, "computedUnits": 2, "match": true, "modifier": "GP" },
    { "code": "97140", "claimedUnits": 1, "computedUnits": 1, "match": true, "modifier": "59" }
  ],
  "issues": [],
  "rulesApplied": "CMS 8-minute rule; Modifier GP; Modifier 59 on 97140 with 97112",
  "auditTrailNote": "38-52 min window -> 3 units; leftover minutes assigned to 97112",
  "confidenceScore": 0.99
}
```

## Copilot Studio wiring
The **CPT Audit** topic calls this, then writes `kops_cptcompliant` +
`kops_totalcptunits` on the encounter and posts `issues[]` into the chat. For the
actual line create/update it hands off to **flow 02** (single writer of billing rows).
