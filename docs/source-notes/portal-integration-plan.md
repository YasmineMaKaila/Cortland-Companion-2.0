# Bringing the dashboards together: role-based portal plan (draft, 11/13/2026)

## What exists today
| Dashboard | Users | Built as | Data |
|---|---|---|---|
| GOAT Excellence (formerly GOAT Brand Standards, MD team) | MD, DOs, support teams | Claude artifact with live shared storage | Shared, but needs Claude accounts |
| DAR Daily Entry (TEST_13) | Site office teams, CMs, DOs | Standalone HTML, headed for SharePoint/Teams | One browser; emails carry a DAR-DATA line for automation |
| Facilities Dashboard (TEST_1) | RFMs, SMs, punch techs, office teams | Standalone HTML, headed for SharePoint/Teams | One browser; same DAR-DATA line format |

## What they already share
- **Community list and property codes:** the same 38 codes in the DAR and the Facilities Dashboard.
- **People and roles:** DAR team rosters, the facilities roster, and the support groups on the GOAT dashboard.
- **Schedules:** same shift labels, Saturday–Friday weeks and 14-day due rule. DAR TEST_13 sends service shifts to the Facilities Dashboard.
- **Goals:** DAR leasing and occupancy goals, GOAT reporting completeness and open items, and facilities process goals (walks, turn time, final walk).

## Target design: one portal, one data layer, views by role
1. **Shared data layer.** One set of lists: Communities (the setup sheet), People & roles, Goals (portfolio standard + community overrides), Schedules, Make-readies/Transfers, Unit items, Message board posts. Every dashboard reads and writes these instead of its own browser storage.
2. **Role views.** Each person lands on their own view and sees only their role:
   - **MD:** portfolio goals rollup, GOAT call, board posts out, exceptions by DO
   - **DO:** their communities' DAR performance against goals, facilities goals against actuals, open items
   - **RFM:** on-call, make-ready goals against actuals, vendor and supply status
   - **CM / office:** DAR entry, schedule, move-ins and move-outs, vendor visits, transfer results
   - **SM:** My work (walks, orders, final walks), team schedule
   - **Punch / service tech:** their tasks, on-call, parts status
3. **Goals that cascade.** Portfolio goals (NOI, occupancy, turn time, OSAT) → DO → community → role. Each role goal is tagged with the portfolio goal it supports. Examples:
   - Move-out walk in 1 day → turn in 5 days → vacant days → occupancy
   - Transfer walk in 2 business days → retention → occupancy
   - Make-ready cost vs the walk estimate → controllable expense → NOI

## Hosting options (confirm with IT before picking)
| Option | Fit | Cost / risk |
|---|---|---|
| A. SharePoint lists + the HTML pages hosted in SharePoint/Teams, synced by Power Automate | Keeps what's built. Site teams use their Microsoft 365 sign-in. | Needs a Power Automate owner. Syncing through flows is slower and less reliable than direct read/write. |
| B. Power Apps + SharePoint/Dataverse + Power BI | Native Microsoft 365 with role security built in. Best long-term fit for site teams. | The pages have to be rebuilt in Power Apps. Licensing (especially Dataverse) and IT support need checking. |
| C. Claude artifacts with shared storage | Fastest for MD/DO views | Doesn't work for site teams, who have no Claude accounts. |

Working recommendation, pending IT input: option A now, B as the long-term home if licensing allows. Keep the MD/DO views as Claude artifacts until then.

## Decisions needed
1. Hosting path, and who in IT or Ops Systems owns it.
2. The approved role list, and what each role can see and edit.
3. The 2027 portfolio goal list and targets, so each process goal ties to one.
4. Who owns the Communities list, so it's the single source for all three dashboards.
