# Phase 2 — Import sample data

Seed rows ported from the prototype (`src/data/tableSchemaData.ts`,
`src/data/clinicalData.ts`). Import **in numeric order** — children depend on
parents being present.

## Import method

Use **Power Apps → your env → the table → … → Import → Import data from Excel/CSV**,
or the unified **make.powerapps.com → Tables → Import → Import data**. The wizard:

1. Upload the CSV.
2. **Map columns** — most map by matching header to `kops_*` logical name.
3. For **lookup / choice** columns, set the mapping explicitly (see per-file notes).
4. Run. Check the import status view for errors; fix and re-run (imports upsert when
   an alternate key matches).

> The header rows use **logical names** so auto-mapping does most of the work.
> Columns prefixed without `kops_` (e.g. `AthleteFullName`) are **lookup helper
> columns** — map them to the lookup field and pick the matching key.

## Order & per-file notes

| # | File | Target table | Lookup / choice mapping |
|---|------|--------------|--------------------------|
| 1 | `1-athletemaster.csv` | `kops_athletemaster` | `kops_currentstage`, `kops_activestatus` → map to the choice; labels match option text exactly. |
| 2 | `2-rtpprotocolgate.csv` | `kops_rtpprotocolgate` | None. `kops_minrsimodified` / `kops_minaclrsiscore` blank cells import as null. `kops_requiresmdsignoff` true/false. |
| 3 | `3-clinicalencounter.csv` | `kops_clinicalencounter` | `AthleteFullName` + `AthleteOrganization` → map both to the **Athlete** lookup using alternate key `kops_athlete_altkey` (Full Name + Club/Team Affiliation). `kops_protocolphase` / `kops_clearancestatus` → choice by label. |
| 4 | `4-biomechanicaltelemetry.csv` | `kops_biomechanicaltelemetry` | `AthleteFullName`+`AthleteOrganization` → **Athlete** lookup (alt key). `EncounterDate` (+ the athlete) → **Encounter** lookup using `kops_encounter_altkey` (Athlete + Encounter Date/Time); blank `EncounterDate` (row 3) imports with no encounter link. |
| 5 | `5-cptbillingitem.csv` | `kops_cptbillingitem` | `EncounterAthlete`+`EncounterOrganization`+`EncounterDate` → **Encounter** lookup via `kops_encounter_altkey`. `kops_modifiercode` / `kops_claimstatus` → choice by label. `kops_totallineamount` is calculated — do **not** map it. |
| 6 | `6-wearabletelemetry.csv` | `kops_wearabletelemetry` | `AthleteFullName`+`AthleteOrganization` → **Athlete** lookup (alt key). |

## Dates

All timestamps are ISO local (`2026-08-25T09:30:00`), no timezone. Date-only columns
(`kops_injurydate`) use `YYYY-MM-DD`. If your env's base language formats dates
differently in the wizard preview, set the column's format to *From: ISO 8601*.

## After import — sanity checks

- `kops_athletemaster`: 5 rows; each has a Status and RTP Stage.
- `kops_rtpprotocolgate`: 5 rows, phases 1–5, phase 5 `Requires MD Sign-off = Yes`.
- `kops_clinicalencounter`: 3 rows, each linked to the right Athlete; `ENC-00001..3`
  auto-assigned.
- `kops_biomechanicaltelemetry`: 3 rows; rows 1–2 linked to an Encounter, row 3 not;
  row 3 `Stage Gate Status = No` (18.2% asymmetry).
- `kops_cptbillingitem`: 6 rows; `Line Amount` populated (e.g. 3 × 44.50 = 133.50).
- `kops_wearabletelemetry`: 6 rows across 4 athletes.

## Re-seeding / teardown

To wipe and re-import: bulk-delete rows via **Advanced find** or a bulk-delete job,
children first. The alternate keys mean re-running an import updates rather than
duplicates matching rows.

---

Next: `../../model-driven-app/BUILD-APP.md` (Phase 3).
