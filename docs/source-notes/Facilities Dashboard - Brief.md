# Facilities Dashboard (TEST_1): brief

**File:** `Facilities Dashboard TEST_1.html` (about 4.5 MB). It's a single self-contained page. Leaflet 1.9.4, MapLibre GL 4.7.1, the site plans and the Cortex data are all built in. It opens in Edge or Chrome from a file, SharePoint or Teams. It's the working build as of the 12/8/2026 handoff: edit this file in place rather than rebuilding it.

## Who it's for
Cortland Atlanta and Columbus facilities teams, about 38 communities. Owner: Tiffany Barnett (MD). DOs: Brian Baker, Weber Jodesty and Niki Kingry.

| Role | What they use it for |
|---|---|
| Service manager | Walks, supply and vendor orders, final walks, PM and certificates, map issues, rounds, vacant walks |
| Punch / service tech | Assigned make-ready tasks, rounds, on-call |
| Office team | Move-outs and move-ins, vendor visits that need unit access, transfer results to send |
| RFM | Everything open across their communities, on-call, goals vs actual |
| Leadership (MD / DO) | Scorecard and rankings, message board posts |

Site teams don't have Claude accounts, so it stays a standalone HTML page.

## What's on it
1. **My work:** pick a role, community and person. You get a 14-day strip and overdue items: walks, orders, vendor visits, punch tasks, final walks, PM and certificate renewals, map issues, rounds, vacant walks and projects. Leadership posts and a goals strip sit on top.
2. **Goals & scorecard:** community goals (occupancy, OSAT, requests closed within 48 hours, open requests, turn time and cost), with each role's goals rolling up to them. Facilities spend is ranked against budget, the DO's communities, the portfolio and the GA/OH totals.
3. **Message board:** FYI or Action required posts aimed by market, role and community, with read tracking, replies and Outlook drafts.
4. **Schedule & on-call:**
   - Who's on, month and week views (Saturday–Friday weeks), and a rotation builder.
   - The schedule email uses the DAR's format and its DAR-DATA line.
   - Service shifts load from the DAR (TEST_13).
5. **Lease expirations & transfers:**
   - Pipeline and CSV import.
   - Transfer and move-out walks on the SOE 102 checklist, with photos, per-item charges and useful-life proration.
   - Make-ready orders with auto-schedule, vendor emails, the full sheet and a Coupa CSV export.
   - Unit items register and voice charting.
6. **Fire, life safety & systems:**
   - Systems & PM registry: 70 standard items, a 90-day calendar, and Vendorply/COI flags.
   - Daily and monthly rounds for the tech and the SM.
   - Vacant and stale unit walks.
   - Community map in 2D site plan, 3D map and 3D satellite. Each building has a record with issues, projects, units by floor and details, plus pins, lines and a Kairos CSV import.
   - Trends with suggested fixes and a 5-year capital outlook.
7. **Team & settings:** community setup sheet, goals intake, roster, vendors (Coupa #, Vendorply status, COI date), standard charges and useful life, email routing, DAR import, and backup/restore.

## Where its data comes from
- **Built into the file (Cortex snapshots):**
  - `SNAP`: 42-community operations and financials (operations as of 11/14/2026, financials YTD Jan–Oct).
  - `SRB` / `SR_MORE`: SightPlan service requests by building, 12 months.
  - `SITE`: site plans, building outlines and units.
  - `VAC`: vacant lists for Duluth and 3131.
- **Site maps loaded:**
  - 3131: unit-level history.
  - Village (108 buildings), North Brookhaven, Battery (1st/2nd/3rd Base), Phipps and Attiva: building-level history.
  - Brooksedge: no history yet.
  - Druid Hills: needs confirming.
  - Duluth: no plan; history for 33 buildings.
- **Typed or pasted in:**
  - OneSite notice and vacant reports
  - Kairos exports
  - DAR schedule lines
  - the setup workbooks once teams return them
- **Storage:** each browser keeps its own copy (IndexedDB `facdash`). Use the backup export/import to move it. Nothing is shared between people yet.

## Open questions
1. **Shared data layer:** where it lives (SharePoint lists + Power Automate now, Power Apps later), and who in IT owns it.
2. **Google Maps API key:** IT needs to issue a Map Tiles API key restricted to the hosting site. Until then, 3D runs on the site plan, and OpenStreetMap works only when the page is hosted.
3. **Coupa:** we need the requisition import template from compliance.
4. **Site data to confirm:**
   - Which community does the "North Druid Hills" map belong to? Its unit numbers don't match OneSite.
   - We need the Brooksedge address-by-building list.
   - Oleander, Buckhead Village, Woodlands and the rest of the portfolio need site maps.
5. **Request history:** the newer sites need unit-level history, either from a pull per community or a monthly SightPlan CSV.
6. **Data cautions:**
   - SightPlan `task_status` is unreliable, so the dashboard uses counts.
   - `VacantDays` is unreliable, so it counts from `MadeReadyDate`.
   - Cortex has no invoice, PO or Coupa tables.
7. **Later builds:** expense reports for corporate teams, and a live Kairos feed (Kairos has no public API).
8. **Refreshing the numbers:** the snapshot data is frozen at its pull dates. Decide how often it gets refreshed.
