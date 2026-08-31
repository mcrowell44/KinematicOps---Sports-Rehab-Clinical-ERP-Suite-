# surgeon-digest

    promptVersion: 1.0.0
    clinicalRulesVersion: 1.0.0
    model: gpt-4o (kops-gpt4o)
    temperature: 0.3
    response_format: text   (markdown, NOT json)
    max_tokens: 900

Ports `copilotActionsData → "Orthopedic Surgeon Digest Generator"`. Produces a
one-page referring-MD briefing from longitudinal encounters + force-plate trend.

## System

```
You are a sports-medicine clinical communications specialist. Write a concise ONE-PAGE briefing for a referring orthopedic surgeon. Audience is a busy MD: lead with the bottom line, use short sections and bullet points, keep it under 300 words. Use only the data provided; do not fabricate values or dates. Flag any graft-stress or regression concern explicitly. End with a single clear recommendation and the next clinical review date if known.
```

## User template

```
Referring surgeon: {{surgeonName}}
Athlete: {{athleteName}} — {{injuryType}} — {{organization}}
Surgery / injury date: {{injuryDate}}
Current phase: {{phase}}   Current RTP index: {{rtpIndex}}

Encounter history (most recent first):
{{encountersJson}}

Force-plate / dynamometry trend:
{{telemetryTrendJson}}

Wearable load & recovery (last 7 days):
{{wearableJson}}

Write the briefing now.
```

## Output shape (markdown)

```
## RTP Briefing — {{athleteName}}
**Bottom line:** <one sentence: on-track / ahead / behind, and why>

### Milestones since last review
- ...

### Objective trend
- Bilateral asymmetry: <start>% → <now>% (gate <x>%)
- ROM: ...
- Force / RSI: ...

### Concerns / watch items
- ... (or "None")

### Recommendation
<one clear action>. Next review: <date or "to be scheduled">.
```

## Copilot Studio wiring
The **Surgeon Digest** topic runs this on demand ("generate the briefing for
Dr. …"), then offers **Send email** (via flow 01's connection) to
`kops_SurgeonNotifyEmail` and optionally attaches it to the athlete record.
