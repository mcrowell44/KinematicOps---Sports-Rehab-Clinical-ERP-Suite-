# Custom connector — `KinematicOps Azure OpenAI`

A thin wrapper over the Azure OpenAI chat/completions endpoint (Phase 5). Built in the
`KinematicOps` solution so it packages with everything else.

Solution → **New → More → Automation → Custom connector** → *Create from blank*.

## General

| Field | Value |
|-------|-------|
| Scheme | HTTPS |
| Host | `oai-kinematicops.openai.azure.com` (your resource host, no `https://`) |
| Base URL | `/openai` |

## Security

Pick one:

- **API key** (fastest): parameter name `api-key`, location **Header**. Value entered
  when the connection is created — paste the Key Vault secret.
- **Microsoft Entra ID (OAuth 2.0)** (preferred): identity provider *Azure Active
  Directory*, Resource URL `https://cognitiveservices.azure.com`, client id/secret
  from an app registration that has the **Cognitive Services User** role on
  `oai-kinematicops`.

## Definition — one operation: `ChatCompletion`

- **Verb**: POST
- **URL**: `/deployments/{deployment}/chat/completions`
- **Path param**: `deployment` (string, default `kops-gpt4o`)
- **Query param**: `api-version` (string, default `2024-10-21`)
- **Request body** (sample to import):

```json
{
  "messages": [
    { "role": "system", "content": "system text" },
    { "role": "user", "content": "user text" }
  ],
  "temperature": 0.2,
  "top_p": 0.95,
  "max_tokens": 1200,
  "response_format": { "type": "json_object" }
}
```

- **Response** (import this sample so the schema is typed):

```json
{
  "id": "chatcmpl-x",
  "choices": [
    { "index": 0, "finish_reason": "stop",
      "message": { "role": "assistant", "content": "{...json string...}" } }
  ],
  "usage": { "prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0 }
}
```

The useful output path is `choices[0].message.content` — a **string** that itself
contains JSON for the json-mode prompts. Topics parse it once more.

## Test

Create a connection, then **Test** with:
- deployment `kops-gpt4o`, api-version `2024-10-21`
- body: system `"Reply with JSON {\"ok\":true}"`, user `"ping"`, `response_format` json_object

Expect 200 and `choices[0].message.content` = `{"ok":true}`.

## Notes
- If you'd rather keep prompt text out of Copilot Studio, make 4 operations
  (`SoapGenerate` etc.) that take only the placeholder values and build the messages
  in an **Azure Function / Logic App** behind this connector. The prompt files in
  `../azure-openai/prompts/` are written to support either split.
- Throughput: the connector inherits the deployment's TPM (Bicep default 30K). Raise
  `capacity` in `main.bicep` if topics start 429-ing.
