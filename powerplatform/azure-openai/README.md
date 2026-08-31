# Phase 5 — Azure OpenAI

Stands up the model endpoint that Copilot Studio (Phase 6) calls for SOAP
generation, RTP triage, CPT audit, and surgeon digests. Ports the prompts that were
inline in `server.ts`.

---

## 1. Provision

Portal path is in `../prerequisites/00-provisioning.md §0.4`. Or deploy with Bicep:

```bash
az login
az group create -n rg-kinematicops -l eastus2
az deployment group create -g rg-kinematicops \
  -f powerplatform/azure-openai/main.bicep \
  -p resourceName=oai-kinematicops location=eastus2 deploymentName=kops-gpt4o
```

Outputs: `endpoint`, `deploymentName`. Get the key with:

```bash
az cognitiveservices account keys list -n oai-kinematicops -g rg-kinematicops --query key1 -o tsv
```

## 2. Configure

Copy `.env.example` → `.env` (git-ignored) and fill in. These same four values go
into the **Copilot Studio custom connector / HTTP action** in Phase 6, and into any
local test script.

| Var | Example |
|-----|---------|
| `AZURE_OPENAI_ENDPOINT` | `https://oai-kinematicops.openai.azure.com/` |
| `AZURE_OPENAI_API_KEY` | `********` (or use Managed Identity / Entra token — preferred for prod) |
| `AZURE_OPENAI_DEPLOYMENT` | `kops-gpt4o` |
| `AZURE_OPENAI_API_VERSION` | `2024-10-21` |

## 3. Prompt library

`prompts/` holds one file per task, each with a **system** block and a **user
template** with `{{placeholders}}`. Versioned — the header pins the
`clinical-rules.json` version it was written against.

| File | Replaces in `server.ts` | Output |
|------|--------------------------|--------|
| `prompts/soap-generate.md` | `/api/scribe/generate-soap` prompt | Structured SOAP JSON (S/O/A/P, cptCodes, icd10, parsed metrics, dataversePayload) |
| `prompts/rtp-triage.md` | `/api/copilot/query` (RTP path) | Go/No-Go clearance JSON vs. the phase gate |
| `prompts/cpt-audit.md` | `/api/copilot/query` (CPT path) | 8-minute-rule unit verification JSON |
| `prompts/surgeon-digest.md` | `copilotActionsData` "Orthopedic Surgeon Digest" | 1-page briefing (markdown) |

All JSON-returning prompts set `response_format = { "type": "json_object" }`.

## 4. Request shape (chat completions)

```
POST {endpoint}openai/deployments/{deployment}/chat/completions?api-version={version}
api-key: {key}
{
  "messages": [
    { "role": "system", "content": "<system block from the prompt file>" },
    { "role": "user",   "content": "<user template with placeholders filled>" }
  ],
  "temperature": 0.2,
  "top_p": 0.95,
  "max_tokens": 1200,
  "response_format": { "type": "json_object" }   // omit for surgeon-digest
}
```

## 5. Data-handling / HIPAA

- Use this **enterprise Azure OpenAI** resource only. Azure OpenAI does **not** use
  prompts/completions to train models and offers the *no content logging / abuse
  monitoring opt-out* (`Limited Access` form) for PHI workloads — submit it.
- Prefer **Managed Identity + Entra ID** auth over the API key; if you must use the
  key, store it in **Azure Key Vault** and reference it from the Copilot Studio
  connector, not in plain env.
- Keep `temperature` low (0.2) so the clinical output stays close to the rule set.

## 6. Optional local smoke test

`node prompts/_test.mjs "ENC-00003"` — a tiny script you can add that reads `.env`,
fills `soap-generate` from a transcript, and prints the JSON. Not required for the
Power Platform path.

## Done when
- [ ] `az cognitiveservices account show` returns the resource, `gpt-4o` deployed as `kops-gpt4o`
- [ ] A curl to the chat/completions URL returns 200 with JSON
- [ ] `.env` filled (and git-ignored)
- [ ] Limited Access / no-logging form submitted
