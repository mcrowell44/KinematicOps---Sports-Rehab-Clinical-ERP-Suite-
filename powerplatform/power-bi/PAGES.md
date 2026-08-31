# Report pages — visual spec

All fields/measures below exist in `KinematicOps.SemanticModel`. `[Measure]` = from
the `_Measures` table. Grid is 1280×720.

---

## Page 1 — RTP Command Center  (`rtpcommand`)

| Area | Visual | Fields |
|------|--------|--------|
| Top KPI row (4 cards) | Card | `[Athletes in Rehab]` · `[Avg RTP Index]` · `[Stage Gate Pass Rate]` · `[Athletes Match-Ready]` |
| Left, mid | Clustered column | Axis `kops_athletemaster[Current Stage]` · Value `[Avg RTP Index]` · line target from `kops_rtpprotocolgate[kops_targetrtpindex]` (add as a second value / analytics line) |
| Right, mid | Line chart | Axis `kops_biomechanicaltelemetry[kops_testtimestamp]` (by day) · Legend `kops_athletemaster[kops_fullname]` · Value `[Avg Bilateral Asymmetry %]` · analytics constant line at 10 |
| Bottom | Table | `kops_athletemaster[kops_fullname]`, `[Current Stage]`, `kops_athletemaster[kops_rtpreadinesspct]`, `[Latest Asymmetry %]`, `[Gate Max Asymmetry %]`, `[Meets Current Gate]`, `kops_athletemaster[kops_assignedclinician]` — conditional-format `[Meets Current Gate]` (green "Meets gate", red "Deficit…") |
| Slicers (top-right) | Slicer | `kops_athletemaster[kops_organization]` · `kops_athletemaster[Current Stage]` |

## Page 2 — Revenue Cycle & CPT Audit  (`revenue`)

| Area | Visual | Fields |
|------|--------|--------|
| KPI row (4 cards) | Card | `[Expected Revenue]` · `[Revenue Paid]` · `[Revenue In Flight]` · `[CPT Compliance %]` |
| Left | Stacked bar | Axis `kops_cptbillingitem[kops_cptcode]` · Legend `kops_cptbillingitem[Claim Status]` · Value `[Billed Units]` |
| Right | Donut | Legend `kops_cptbillingitem[Claim Status]` · Value `[Expected Revenue]` |
| Mid band | Column | Axis `DateTable[Month]` · Value `[Expected Revenue]` and `[Revenue Paid]` |
| Bottom | Table | `kops_clinicalencounter[kops_encountername]`, `kops_athletemaster[kops_fullname]`, `kops_clinicalencounter[kops_encounterdate]`, `kops_clinicalencounter[kops_totaltimedminutes]`, `kops_clinicalencounter[kops_totalcptunits]`, `kops_clinicalencounter[kops_cptcompliant]` — filter visual to `kops_cptcompliant = False` for the audit queue, or add a `[CPT Compliance %]` KPI + a bookmark toggle |
| Slicer | Slicer | `kops_cptbillingitem[Modifier]` · `DateTable[Month]` |

## Page 3 — Athlete Load & Recovery  (`athleteload`)

| Area | Visual | Fields |
|------|--------|--------|
| KPI row (3 cards) | Card | `[Avg Recovery Score]` · `[Avg Resting HRV]` · `[Player Load (last 7d)]` |
| Left | Line/area | Axis `kops_wearabletelemetry[kops_recordedat]` (day) · Legend `kops_athletemaster[kops_fullname]` · Value `kops_wearabletelemetry[kops_recoveryscore]` |
| Right | Line | Axis `kops_wearabletelemetry[kops_recordedat]` · Value `[Player Load (last 7d)]` and `[High-Speed Running (last 7d, m)]` (dual axis) |
| Bottom | Matrix | Rows `kops_athletemaster[kops_fullname]` · Values `[Avg Resting HRV]`, `[Avg Recovery Score]`, `kops_wearabletelemetry[kops_sleepperformancepct]` (avg), `[Latest Asymmetry %]` — data bars on recovery |
| Slicer | Slicer | `kops_wearabletelemetry[kops_sourceplatform]` · `kops_athletemaster[kops_organization]` |

---

## Cross-page

- **Sync slicers**: `kops_organization` and athlete name across all 3 pages
  (*View → Sync slicers*).
- **Drillthrough**: create a hidden "Athlete 360" page with target
  `kops_athletemaster[kops_fullname]`; right-click any athlete → drill to it.
- **Mobile layout**: *View → Mobile layout* on Page 1 — stack the 4 KPI cards + the
  caseload table for the surgeon's phone.
- **Theme**: the report uses base theme `CY24SU06`; apply a KinematicOps color theme
  JSON later if you want brand colors.
