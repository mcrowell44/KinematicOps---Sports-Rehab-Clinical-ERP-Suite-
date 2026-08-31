# Phase 1 — Build the Dataverse tables

Prereq: Phase 0 complete (environment, publisher `kops`, solution `KinematicOps`).
Full field specs are in `tables.json` — this file is the click path.

Work **inside the `KinematicOps` solution** the whole time
(`make.powerapps.com` → Solutions → KinematicOps).

Estimated time: 60–90 min for all 6 tables.

---

## 1. Create the 5 global choice sets first

Solution → **New → More → Choice** (or **New → Choices**). For each row in
`tables.json → globalChoices`:

| Display name | Items (label → value) |
|---|---|
| RTP Stage | Phase 1: Acute Management → 100000001 · Phase 2: Sub-Acute Rehab → 100000002 · Phase 3: Dynamic Load → 100000003 · Phase 4: Sport-Specific Drills → 100000004 · Phase 5: Pitch Clearance → 100000005 |
| Athlete Status | Active Rehab · Sub-Acute · Cleared for Match · Full Cleared · Maintenance |
| Clearance Status | Approved for Stage Progression · Conditional · Stage Gate Pending · Cleared for Match |
| CPT Modifier | GP · 59 · GO · 95 |
| Claim Status | Auto-Validated · Synced to EHR · Submitted · Paid · Denied |

- Set the **name** so the logical name becomes `kops_rtpstage`, `kops_activestatus`,
  `kops_clearancestatus`, `kops_modifier`, `kops_claimstatus`.
- Let Dataverse assign values, or type the explicit values above so they match
  `tables.json` (recommended — flows and Power BI key on them).
- **Save** each.

## 2. Create each table

Solution → **New → Table → Table (advanced properties)**. Repeat for all 6.

### General pattern (do this for every table)

1. **Display name** / **Plural name** — from `tables.json` (`displayName` /
   `displayCollectionName`).
2. Expand **Advanced options**:
   - **Schema name** → confirm it reads `kops_<logicalname>` exactly (e.g.
     `kops_athletemaster`). Remove any auto-inserted underscore.
   - **Ownership** — from `tables.json` (`ownership`). `kops_rtpprotocolgate` is
     **Organization**; all others **User or team**.
   - Leave "Create a new activity table" **off**; leave Notes/Attachments **off**
     except `kops_clinicalencounter` → turn **Attachments on** (for future FHIR/PDF).
3. **Primary column** — click *Primary column* tab **before saving**:
   - Text primary (`kops_athletemaster`, `kops_rtpprotocolgate`): set Display name +
     schema name + max length from `tables.json → primaryColumn`.
   - Autonumber primary (`kops_clinicalencounter`, `kops_biomechanicaltelemetry`,
     `kops_cptbillingitem`, `kops_wearabletelemetry`): set **Data type =
     Autonumber**, **Autonumber type = String prefixed number**, and paste the
     `format` string (e.g. `ENC-{SEQNUM:00000}`).
4. **Save** the table.
5. Open the table → **Columns → New column** for each entry in `tables.json →
   columns`. Map the `type` field:

   | `tables.json` type | Maker portal setting |
   |---|---|
   | `Text` | Single line of text · Text · max length |
   | `TextArea` | Multiple lines of text · max length |
   | `WholeNumber` | Whole number · set Minimum/Maximum |
   | `Decimal` | Decimal number · set Precision (`precision`) + min/max |
   | `Currency` | Currency |
   | `DateOnly` | Date and time · **Date only** · behavior *User local* |
   | `DateTime` | Date and time · **Date and time** · behavior *User local* |
   | `YesNo` | Yes/No · set Default |
   | `Choice` | Choice · **Use existing choice** → pick the `choice` global set |
   | `Lookup` | Lookup · **Related table** = `target` |
   | `Autonumber` | (primary only — see step 3) |

   - Set **Required** per the `required` field (`Business required` where listed;
     otherwise leave *Optional*).
   - Paste the `description` — it carries the FHIR mapping and is surfaced as field
     help text in the app.
   - **Save** each column.

### Table-by-table specifics

| Table | Watch out for |
|---|---|
| `kops_athletemaster` | 8 custom columns. `kops_currentstage` & `kops_activestatus` use existing choices. After creation, add the **alternate key** (§3). |
| `kops_rtpprotocolgate` | Organization-owned. `kops_minrsimodified` and `kops_minaclrsiscore` stay **Optional** (blank for early phases). |
| `kops_clinicalencounter` | Autonumber primary `ENC-{SEQNUM:00000}`. Create the `kops_athlete` **Lookup → Athlete** — this auto-creates the 1:N relationship. Turn on **Attachments** in table settings. 18 columns. |
| `kops_biomechanicaltelemetry` | Two lookups: `kops_athlete` (required) and `kops_encounter` (optional). |
| `kops_cptbillingitem` | `kops_totallineamount`: create as a **Calculated** column (Currency) with formula `kops_billedunits * kops_unitreimbursement`. (Dataverse rollups can't multiply two fields on the same row; calculated can.) |
| `kops_wearabletelemetry` | All simple types + one required lookup. |

## 3. Alternate keys

`kops_athletemaster` → **Keys → New key**:
- Name: `kops_athlete_altkey`
- Columns: **Full Name** + **Club / Team Affiliation**
- Save. Wait for status **Active** (~1 min).

`kops_clinicalencounter` → **Keys → New key**:
- Name: `kops_encounter_altkey`
- Columns: **Athlete** + **Encounter Date/Time**
- Save. Wait for **Active**.

These let the sample-data import and the flows upsert by natural keys instead of
GUID — and let the CPT-billing / biomech CSVs resolve their `kops_encounter` lookup
by (athlete, date).

## 4. Relationships check

`tables.json → relationships` should all now exist from the lookups you created.
Verify on each child table → **Relationships**. Set **behavior**:
- Athlete → Encounter / Biomech / Wearable, and Encounter → CPT Billing: open the
  relationship → **Advanced** → Type of behavior = **Parental**.
- Encounter → Biomech (`kops_encounter`): leave **Referential**, *Remove link* on delete.

## 5. Publish

Solution → **Publish all customizations**.

## 6. (Optional) Snapshot the schema back into this repo

With `pac` CLI authenticated to your env:

```bash
pac solution export --path ./powerplatform/dataverse/KinematicOps_1_0_0_0.zip \
  --name KinematicOps --managed false
```

Commit the ZIP so the built schema is version-controlled alongside `tables.json`.

---

## Done when

- [ ] 5 global choices published (`kops_rtpstage`, `kops_activestatus`, `kops_clearancestatus`, `kops_modifier`, `kops_claimstatus`)
- [ ] 6 tables exist with all columns from `tables.json`
- [ ] `kops_clinicalencounter.kops_athlete`, `kops_biomechanicaltelemetry.kops_athlete`/`kops_encounter`, `kops_cptbillingitem.kops_encounter`, `kops_wearabletelemetry.kops_athlete` lookups created
- [ ] `kops_cptbillingitem.kops_totallineamount` calculated column returns billed × rate
- [ ] `kops_athlete_altkey` is Active
- [ ] Publish all customizations succeeded

Next: `sample-data/README.md`.
