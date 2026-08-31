# Phase 7 — Power BI

`KinematicOps.pbip` is a **PBIP project** (folder-based, source-controlled):

```
KinematicOps.pbip                     ← open THIS in Power BI Desktop
KinematicOps.SemanticModel/           ← TMDL model over Dataverse (the real deliverable)
  definition/
    model.tmdl, expressions.tmdl, relationships.tmdl
    tables/*.tmdl        (6 Dataverse tables + DateTable + _Measures)
    roles/SurgeonReadOnly.tmdl
KinematicOps.Report/                  ← 3 empty pages; you add visuals per PAGES.md
```

You have Power BI Pro/PPU. You also need **Power BI Desktop** (free) —
`../prerequisites/00-provisioning.md §0.7`. Use the **Sept 2024 or later** build
(PBIP + TMDL are GA there; older builds need the preview toggles under
*File → Options → Preview features → "Power BI Project (.pbip) save format"* and
*"Store semantic model using TMDL format"*).

---

## 1. Open + point at your environment

1. Open `KinematicOps.pbip` in Power BI Desktop.
2. **Transform data → Edit parameters** (or *Model view → DataverseEnvironmentUrl*).
   Set it to your env URL from Phase 0.1, e.g. `https://org1a2b3c.crm.dynamics.com`
   (no trailing slash needed; **no** `https://` is wrong — include it).
3. **Close & Apply**. When prompted for the data source, sign in with
   **Organizational account** (your Dataverse user). The connector is
   `CommonDataService.Database` (Dataverse TDS endpoint) — no gateway needed for
   scheduled refresh in the Service.
4. First refresh pulls the 6 tables. If a table errors on a missing column, it means
   that Dataverse column wasn't created in Phase 1 — fix the table, not the model.

### If the model won't load / prompts to repair
The TMDL here is hand-authored. Desktop may ask to upgrade the format or flag a
lineage tag — accept the repair; it rewrites the files in canonical form. Re-save.
If a specific `.tmdl` table fails to parse, delete that one file, refresh (the table
drops out), then re-add it via **Get data → Dataverse** and recreate its calculated
columns from `../dataverse/tables.json`.

## 2. Choice columns (verify)

The model imports choices (`kops_currentstage`, `kops_activestatus`,
`kops_clearancestatus`, `kops_modifiercode`, `kops_claimstatus`) as **integers**
(100000001…) and maps them to text with `SWITCH` calculated columns
(*Current Stage*, *Status*, *Clearance Status*, *Modifier*, *Claim Status*).

Some Dataverse connector versions instead surface a formatted-label column
(e.g. `kops_currentstagename`). If you see those:
- point the `SWITCH` columns' source at the `…name` column instead, **or**
- delete the `SWITCH` columns and use the `…name` columns directly in visuals.
Keep the option **values** in `../dataverse/tables.json` as the reference either way.

## 3. Model checks (Model view)

- 6 active relationships + 1 inactive (`biomech_encounter`) — matches
  `KinematicOps.SemanticModel/definition/relationships.tmdl`.
- `DateTable` marked as a date table (it carries `dataCategory: Time` +
  `Date` is the key). If Desktop lost the mark: *Table tools → Mark as date table → Date*.
- `_Measures` is a 1-row hidden table holding all measures — hide the `_` column.

## 4. Build the 3 pages

Visuals aren't authored in the files (hand-written visual JSON is brittle). Open each
page and drop visuals per **`PAGES.md`** — every visual there names the exact
field/measure from this model. ~30–45 min.

## 5. Publish

**Home → Publish → workspace `KinematicOps`**. Then in the Service:
- **Semantic model → Settings → Data source credentials** → edit → **OAuth2**, sign in.
- **Scheduled refresh** → on, pick a cadence (e.g. every 3h).
- **Security** (if using RLS) → add surgeon users/AAD group to the **SurgeonReadOnly**
  role.
- Build an **app** or share the report for the surgeon / athletic-director audience.
- Optional: pin the RTP Command Center visuals to a dashboard for Power BI Mobile
  (the blueprint's "surgeon on their phone" scenario).

## 6. Embed back into the model-driven app (optional)

Model-driven app → **New page → Dashboard → Power BI embedded**, or add a Power BI
**tile** to the RTP Command Center dashboard from Phase 3, so clinicians see the same
numbers without leaving the app.

---

## Done when
- [ ] `DataverseEnvironmentUrl` set; refresh succeeds against your env
- [ ] Choice columns show text, not `100000003`
- [ ] Relationships match `relationships.tmdl`
- [ ] 3 pages built from `PAGES.md`
- [ ] Published to `KinematicOps` workspace with OAuth2 + scheduled refresh
