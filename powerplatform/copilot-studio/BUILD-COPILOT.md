# Phase 6 — Copilot Studio

Builds **"KinematicOps Clinical Copilot"** and embeds it in the model-driven app's
Encounter form. It orchestrates the four Azure OpenAI prompts (Phase 5) and writes
back to Dataverse.

Prereqs: Phases 1–5. Same environment as everything else
(`copilotstudio.microsoft.com` → correct env).

Files:
- `azure-openai-connector.md` — the custom connector the topics call (build this first)
- `copilot-and-topics.md` — the copilot config + 4 topics, step by step

Estimated time: 2–3 hrs.

---

## Order

1. **Custom connector** — `azure-openai-connector.md`. One connector, four operations
   (`SoapGenerate`, `RtpTriage`, `CptAudit`, `SurgeonDigest`) — or one generic
   `ChatCompletion` operation you pass the system/user text to. The generic route is
   simpler; the four-operation route keeps prompts server-side. This guide uses the
   **generic `ChatCompletion`** operation and stores prompt text in Copilot Studio.
2. **Create the copilot** — `copilot-and-topics.md §1`.
3. **Build the 4 topics** — `§2`–`§5`.
4. **Wire Dataverse actions** — each topic ends by updating `kops_clinicalencounter`
   or `kops_athletemaster` and (for billing) calling **flow 02**.
5. **Publish** — `§6`.
6. **Embed in the app** — `§7`: add the Copilot chat control to the Encounter form's
   "Ambient Capture" section.

## Design rules (keep the writers single)

| Data | Written by | Copilot's role |
|------|-----------|----------------|
| SOAP fields, ICD-10, parsed metrics, RTP score on the encounter | **Copilot** (SOAP topic) | primary writer |
| `kops_cptbillingitem` rows, `kops_cptcompliant` | **flow 02** | Copilot calls flow 02, shows the result |
| `kops_currentstage` | **flow 03** (or BPF) | Copilot shows the recommendation only |
| `kops_athletemaster.kops_rtpreadinesspct` | **flow 01** | Copilot may set the encounter `kops_rtpscore`; flow 01 rolls it up |

## Auth / PHI

- Custom connector auth: **API key** from Key Vault, or (better) **Microsoft Entra ID
  (OAuth)** against the Azure OpenAI resource with the connector's app registration
  granted `Cognitive Services User`.
- In the copilot's **Generative AI** settings, set content moderation to **High** and
  disable **conversation transcript retention** beyond what you need for audit.
- Restrict the copilot's **authentication** to *"Only for Teams and Power Apps"* /
  Entra ID — no anonymous web.

## Done when
- [ ] Custom connector `KinematicOps Azure OpenAI` tests green (`ChatCompletion` → 200)
- [ ] Copilot has 4 published topics
- [ ] Running the SOAP topic on `ENC-00001` populates all four SOAP fields
- [ ] CPT topic result matches flow 02 for `ENC-00003`
- [ ] Copilot pane visible on the Encounter form
