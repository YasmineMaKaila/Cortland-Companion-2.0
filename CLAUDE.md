# CLAUDE.md: working on The Cortland Companion

Read this before changing anything. Then read `README.md` and `docs/HANDOFF.md`.

## Owner and style
- Owner: Yasmine Parks (Cortland). Facilities Dashboard owner: Tiffany Barnett, Managing Director.
- Writing style for anything the user reads, including UI copy and docs: blunt and declarative, no filler, **no em dashes**, plain words.
- Look: navy `#0B3A7A`, lime `#A6CE39`, Outfit type, white cards on a grid. Each top tab has its own pastel color (`TABS[].color`).
- Deliver finished, working results. Don't rebuild a feature from scratch when it can be edited in place.

## Build, test, ship
```
python3 build.py                                   # dist/cortland-companion.html  (light, must stay under 16 MB)
python3 build.py --full                            # dist/cortland-companion-full.html (all PDFs)
python3 build.py --check <published.html>          # proves the source rebuilds a given file exactly
python3 tests/test_roles.py [file]                 # every role x tab x page x view switch; must report 0 errors
```
The light build is what gets published as the claude.ai artifact. Keep it under 16 MB: check the size `build.py` prints. Large new assets go in the full build only (`build.json` `pdfs[].light: false`).

## How the app works
One page, no framework. `src/js/*.js` are joined in filename order into one script, so later files can wrap functions from earlier ones.

- **Roles.** `#role` ("Preview as") label maps to a key through `ROLE_OF` (`01-roles.js`). Keys:
  - Community: `community` (Leasing and Sales Consultant), `cm`, `scm` (Senior CM, 4 communities), `crm`.
  - Leadership: `dm` (means Associate Director of Operations, there is no District Manager), `do`, `md`.
  - COE: `sas`, `rs`, `art`, `hub`, `leader`.
  - Service: `service` (Service Associate, Maintenance Technician and Service Manager; `guideKey(r)` tells them apart by label), `rfm`.
  - Other: `csc`.
  - `roleKey()` returns the current key. `LEAD`, `COE`, `MULTI`, `DAR_ROLES`, `FAC_ROLES`, `WO_ROLES`, `PORTFOLIO_ROLES` group them.
- **Tabs.** `TABS` (`02-...js`). A tab with `roles` shows only for those keys. `daily`, `map` and `wo` are kept with `roles:[]`: they now live as pages under My Work, and `render()` redirects old links.
- **Pages.** `pagesFor(tab, role)` returns `[[label, key], ...]` (`04-...js`). `render_key(key, role)` returns the page HTML (`31-page-renderers.js`). `state.page` holds the **label**, so labels must be unique within a tab.
- **The wrapper chain.** Later features extend routing by wrapping, not by editing the base:
  - `35-my-responsibilities.js` wraps `pagesFor` and `render_key`. In My Work it adds My responsibilities, My calendar, Daily Report, Units & work orders, Problem units and Down to the Details, and folds in the old DTD pages.
  - `39-page-routing-hooks.js` wraps them again. It adds My Legacy Journey to My Goals and routes `units`, `mycal`, `dtd-all` and `legacy`.
  - To add a page, add it to a wrapper or to the base `pagesFor`, and route its key in `39-page-routing-hooks.js`.
- **Render.** `render()` (`43-render.js`) redraws the tab bar, page list, sidebar and `#content`. `dtRefresh()` redraws only `#content` and keeps the scroll position: use it after in-page state changes. `go(tab, page)` navigates.
- **Events.** Features use delegated `document` listeners on their own `data-*` attributes (for example `data-cm`, `data-uv`, `data-dtv`, `data-mcd`, `data-fx`). Pick a new attribute name for a new feature and grep first to avoid collisions.
- **"Today".** The demo is fixed at Mon, Nov 16, 2026: `TODAY` and `TODAY_J`. Cortex snapshots are dated 12/3/2026 (`CM_DATA.asof`). The embedded Facilities Dashboard uses the real date.
- **State.** In memory only, so it resets on reload. Exceptions: the Facilities Dashboard saves to IndexedDB `facdash` (same origin, because it loads through `srcdoc`), and the live pilot logs usage through the artifact `db` capability.

## Embedded apps
- **Daily Report.** `dar-data` is MD Team Dashboard v22. `darWithRole()` injects `DAR_BRIDGE` (SSO role, no password for CMs) and `DAR_ENH` (steppers, pick lists).
- **Portfolio.** It uses the same file. `mdWithRole()` and `MDD_BRIDGE` open the DO/MD leader view already signed in by role.
- **Facilities Dashboard.**
  - `fac-data` is TEST_1, gzip and base64, unzipped with `DecompressionStream`.
  - It runs in one persistent iframe (`#facHost`) beside `<main>`. Each of its 7 tabs is a Companion page (`fx-d-<tab>`), and switching pages calls `__companionTab` inside the frame instead of reloading.
  - `FAC_STYLE` hides its own header and tabs. `FAC_API` sets role, community and person.
  - Edit the dashboard itself in `assets/embedded/facilities-dashboard.html`.
- **Playbooks.** `sas-`, `rs-` and `art-playbook-data` load through `pbHtml()`.

## Data and sources (live version targets)
| Data | Now | Live source |
|---|---|---|
| Sign-in, role, community | "Preview as" | Microsoft SSO and the org chart |
| Units, vacancies, made-ready dates | `data/cmap-data.json`, `data/resp-data.json` (Cortex 12/3) | Cortex `cortal.unit_current` |
| Work orders, make-ready tasks | same snapshot | Cortex `cortal.sightplan_work_order` |
| Pre-close and AME | `CLOSE_CAL` in `35-my-responsibilities.js` (Nov and Dec 2026 calendars) | SharePoint, Tools & Resources › Accounting_and_Expenses › 2026 Accounting Close Calendar |
| Learning and refreshers | sample, from the onboarding guides | TalentQuest scheduled report |
| One-on-ones | `ONE` sample | Outlook and Teams through Microsoft Graph |
| Live pilot tiles | `src/js-tail/live-pilot.js` queries Cortex through the artifact `mcp` capability | same |

### Cortex cautions
- `sightplan_work_order` has several rows per task. Take the latest per `sightplan_task_id`, and treat a task as open only if no row shows Closed, Canceled or a completion date. `is_task_open` is null.
- `unit_current.VacantDays` is wrong for these communities (the same value for every unit). Use `MadeReadyDate`.
- OneSite building numbers are blank. Use the SightPlan building name, or parse the unit number (3131: `10101` = building 10, floor 1).

## Known loose ends
- `33-facilities-rebuilt-old-helpers.js` is the rebuilt Facilities module from before the real dashboard arrived. Its pages are no longer shown, but other features still use `fxE`, `fx$`, `render_fx`, `fxGo` and its CSS classes (`fx-row`, `fx-link`, `fx-seg`). Remove the dead page code with care and run the tests.
- One image (`assets/img/ONESITE.png.b64.txt`) has malformed base64 in the original, so it is stored as text to keep the rebuild exact. Replace it with a good file when convenient.
- The light build shows a "not in this live pilot yet" note for PDFs it leaves out (`src/js-tail/light-pdf-fallback.js`). The full build drops that script.
- Open questions for the owner are in `docs/HANDOFF.md`.
