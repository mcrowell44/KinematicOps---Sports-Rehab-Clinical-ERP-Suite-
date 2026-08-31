# Phase 3 — Model-driven app

Prereq: Phases 1–2 done (tables + sample data). Work inside the `KinematicOps` solution.
Spec: `app-definition.json`. Business rules + the Business Process Flow: `business-rules-and-bpf.md`.

Estimated time: 90 min.

---

## 1. Forms (build before the app)

For each table, open it in the solution → **Forms** → edit the **Information / Main**
form (or **New form → Main**) and arrange per `app-definition.json → forms`.

Priority order:

1. **`kops_clinicalencounter` — "Encounter — Main"** — this is the clinician's main
   surface. Build the two tabs (**Scribe**, **Billing**) with the sections listed.
   Leave a blank 1-column section labelled *"Ambient Capture"* on the Scribe tab —
   Phase 6 drops the Copilot chat control there.
   - Make `kops_transcript` a full-width multi-line control, 6+ rows.
   - Put `kops_soap*` fields full width.
   - Set `kops_cptcompliant`, `kops_powerautomatesynced`, `kops_scribemodelsource` to
     **Read-only** on the form (they're set by flows).
2. **`kops_athletemaster` — "Athlete — Main"** — Summary tab + Timeline tab with the
   three sub-grids. Add the **Patient-to-Pitch** BPF (section 3) to the header.
3. The remaining four tables can keep a single-tab main form with the sections in
   `app-definition.json`.

Publish after forms.

## 2. Views

For each table → **Views** → **New view** (or edit an existing system view) per
`app-definition.json → views`. Notes:

- Filters use maker-portal filter UI. `ThisWeek`, `Last7Days`, `ThisMonth` are
  built-in relative operators on date columns.
- `CPT Lines by Encounter` has `"scope": "subgrid"` — it's the view the Encounter
  form's **CPT Lines** sub-grid points at; still create it as a normal view.
- Set the **default view** for each table's main area as noted in `siteMap`.

## 3. Charts (for the dashboard)

- `kops_athletemaster` → **Charts → New chart**: *Column*, Legend = `kops_currentstage`,
  Value = **Average of** `kops_rtpreadinesspct`. Name **"RTP Index by Stage"**.
- `kops_biomechanicaltelemetry` → **Charts → New chart**: *Line*, X = `kops_testtimestamp`
  (by day), Series = `kops_athlete`, Value = **Max of** `kops_bilateralasymmetrypct`.
  Name **"Asymmetry % over time"**.

## 4. Dashboard

Solution → **New → Dashboard → 2-column overview** → build `kops_rtp_dashboard`
("RTP Command Center") with the four components in `app-definition.json → dashboard`.

## 5. The app

Solution → **New → App → Model-driven app**.

1. Name **KinematicOps Clinical Console**, unique name `kops_clinicalconsole`.
2. **+ Add page → Navigation / Table** — add all 6 tables.
3. Open the **Navigation** editor and rebuild the three areas
   (**Clinical**, **Revenue**, **Protocol**) with the groups and sub-areas from
   `app-definition.json → siteMap`. Add the **RTP Command Center** dashboard as a
   sub-area under *Protocol → Return to Play*.
4. For each table page, set **Default view** and **Default form** per the spec.
5. **Save → Publish**.
6. **Play** to smoke-test: open an athlete, confirm the three sub-grids load; open an
   encounter, confirm both tabs render.

## 6. Security roles (minimum)

Solution → **New → Security role** (or copy *Basic User*):

| Role | kops_* tables | Notes |
|------|---------------|-------|
| `KinematicOps Clinician` | Create/Read/Write on all 6, **User** level (own + team) | Day-to-day PT/ATC |
| `KinematicOps Biller` | Read all; Write on `kops_cptbillingitem`, `kops_clinicalencounter` | Revenue cycle |
| `KinematicOps Surgeon (read)` | Read-only on `kops_athletemaster`, `kops_clinicalencounter`, `kops_biomechanicaltelemetry` | Referring MD portal / Power BI RLS mirror |

Assign yourself **KinematicOps Clinician** + **System Administrator** for the build.

## 7. Snapshot back to repo (optional)

```bash
pac solution export --path ./powerplatform/model-driven-app/KinematicOps_app_1_0_0_0.zip --name KinematicOps --managed false
```

---

## Done when

- [ ] Encounter form has Scribe + Billing tabs and a blank "Ambient Capture" section
- [ ] Athlete form has 3 working sub-grids + the Patient-to-Pitch BPF
- [ ] All views from the spec exist and are set as defaults
- [ ] `RTP Command Center` dashboard renders 4 components
- [ ] `KinematicOps Clinical Console` app plays without errors
- [ ] 3 security roles created

Next: `../power-automate/README.md` (Phase 4).
