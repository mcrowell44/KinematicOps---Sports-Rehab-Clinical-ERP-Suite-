# Phase 0 — Provisioning

Do these in order. Times are wall-clock; most steps are a few minutes plus wait time.

---

## 0.1 Power Platform Developer environment (free, has Dataverse)

1. Go to <https://aka.ms/PowerAppsDevPlan> and sign in with your work/school account
   (`@yourtenant.onmicrosoft.com` or a company domain). Personal Microsoft accounts
   (outlook.com/gmail) **cannot** get Dataverse — if that's all you have, start a
   Microsoft 365 Developer Program tenant first: <https://developer.microsoft.com/microsoft-365/dev-program>.
2. Accept the Developer Plan. It provisions a personal environment named
   `<You>'s Environment` with a Dataverse database. Wait ~5–10 min.
3. Confirm at <https://admin.powerplatform.microsoft.com> → **Environments** — you
   should see one with **Database: Ready** and type **Developer**.
4. Note the **Environment URL** (e.g. `https://org1a2b3c.crm.dynamics.com`). You need
   it for Power BI, Copilot Studio, and every runbook.

> If you have Power Platform admin rights on a real tenant, you can instead create a
> dedicated **Sandbox** environment with Dataverse and a Managed Environment later
> for production. The Developer env is fine for the whole build-out.

## 0.2 Publisher with prefix `kops`

1. <https://make.powerapps.com> → pick your environment (top-right).
2. Left nav → **Solutions** → **… (ellipsis)** → **Publishers** → **New publisher**.
   - Display name: `KinematicOps`
   - Name: `KinematicOps`
   - **Prefix: `kops`**  ← must be exactly this
   - Choice value prefix: `10000` (default is fine)
   - Save.

## 0.3 Solution `KinematicOps`

1. **Solutions** → **New solution**.
   - Display name: `KinematicOps`
   - Name: `kops_KinematicOps` (portal will set `KinematicOps`; leave it)
   - Publisher: **KinematicOps** (the one from 0.2)
   - Version: `1.0.0.0`
   - Save.
2. **Open the solution and stay inside it** for all table/app/flow work so components
   get the `kops` prefix and are packaged together.

## 0.4 Azure subscription + Azure OpenAI (for Phase 5/6)

You can defer this until Phase 5, but the access request has a lead time, so start now.

1. Create/verify an Azure subscription: <https://azure.microsoft.com/free> (free
   credit) or pay-as-you-go. A billing profile is required even within free credit.
2. Request Azure OpenAI access: <https://aka.ms/oai/access> — one short form, tied to
   your subscription ID. Approval is typically < 1 business day. As of 2024+, most
   subscriptions are auto-approved for standard models including GPT-4o.
3. After approval: Azure Portal → **Create a resource** → **Azure OpenAI** →
   - Resource group: `rg-kinematicops`
   - Region: one that has **gpt-4o** (e.g. `eastus2`, `swedencentral`) — check
     <https://learn.microsoft.com/azure/ai-services/openai/concepts/models>.
   - Name: `oai-kinematicops`
   - Pricing tier: `Standard S0`
4. Open the resource → **Azure AI Foundry portal** → **Deployments** → **Deploy model**
   → `gpt-4o` → deployment name **`kops-gpt4o`** → deployment type **Standard**.
5. Record from **Keys and Endpoint**:
   - Endpoint: `https://oai-kinematicops.openai.azure.com/`
   - Key 1
   - API version: `2024-10-21` (or latest GA)
   - Deployment name: `kops-gpt4o`

   Put these in `azure-openai/.env` (Phase 5 gives you the template) — **never commit real keys**.

## 0.5 Copilot Studio

1. <https://copilotstudio.microsoft.com> → sign in → pick the **same environment** as 0.1.
2. If prompted, start the **30-day trial**, or have an admin assign a Copilot Studio
   license / enable the pay-as-you-go meter in the Power Platform admin center
   (**Billing → Pay-as-you-go**, needs an Azure subscription from 0.4).
3. No copilot is created yet — Phase 6 does that.

## 0.6 Power BI workspace (you already have Pro/PPU)

1. <https://app.powerbi.com> → **Workspaces** → **New workspace** → `KinematicOps`.
2. Phase 7 publishes the `.pbip` here. For scheduled Dataverse refresh you'll set up
   credentials (OAuth2, your account) when you first publish — no gateway needed for
   the Dataverse connector.

## 0.7 Optional local tooling

| Tool | Install | Used for |
|------|---------|----------|
| Power BI Desktop | <https://aka.ms/pbidesktop> (or Store) | Opening/editing the `.pbip` in Phase 7 |
| Power Platform CLI (`pac`) | `dotnet tool install --global Microsoft.PowerApps.CLI.Tool` or VS Code extension | Optional: `pac solution export/import` to back up your work as a ZIP into this repo |
| Azure CLI | <https://aka.ms/installazurecli> | Optional: deploy `azure-openai/main.bicep` instead of the portal |

---

## Done when

- [ ] `admin.powerplatform.microsoft.com` shows a Developer environment, Database: Ready
- [ ] Environment URL recorded
- [ ] Publisher `KinematicOps` / prefix `kops` exists
- [ ] Solution `KinematicOps` exists and is empty
- [ ] Azure OpenAI access request submitted (approval pending is fine for now)
- [ ] Copilot Studio opens in the same environment
- [ ] Power BI workspace `KinematicOps` created

Next: `../dataverse/BUILD-TABLES.md`.
