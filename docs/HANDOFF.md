# The Cortland Companion: handoff (12/9/2026)

## Starter message for Claude Code
> I'm continuing The Cortland Companion, a role-based intranet home for Cortland associates. This repo is the source. Read CLAUDE.md, then README.md, then docs/HANDOFF.md. Keep the Companion look (navy, lime, Outfit, white cards). Edit in place, run `python3 build.py` and `python3 tests/test_roles.py` after every change, and keep the light build under 16 MB. My style: blunt and declarative, no filler, no em dashes, finished results I can use.

## Where things stand
- **Published:** the light build is the claude.ai artifact "The Cortland Companion" (claude.ai/artifact/BGMYHK2U6GhwVgdiVmvpQA), Version 17, shared with the Cortland organization. `python3 build.py --check` against that file passes.
- **Roles in "Preview as" (17):**
  - Community: Leasing and Sales Consultant, Community Manager, Senior Community Manager, Community Relations Manager.
  - Leadership: Associate Director of Operations, Director of Operations, Managing Director.
  - COE: SAS Associate, RS Associate, ART (RS), Leasing Hub Specialist, COE Leader.
  - Service: Service Associate, Maintenance Technician, Service Manager, Regional Facilities Manager.
  - Other: CSC Associate.
- **Leadership chain:** Managing Director > Director of Operations > Associate Director of Operations > Community Manager. There is no District Manager.

## Tabs and pages
| Tab | Who | Pages |
|---|---|---|
| Home | Everyone | At a glance, goal race, checklist, team calendar, pod card, pins, Love how you…, SharePoint news |
| Portfolio | ADO, DO, MD, RFM | MD Team Dashboard v22 leader view, signed in by role (no password) |
| Facilities | Service, RFM, CM, Senior CM, ADO, DO, MD | The real Facilities Dashboard TEST_1, broken out into 7 pages: My work, Goals & scorecard, Message board, Schedule & on-call, Lease expirations & transfers, Fire life safety & systems, Team & settings. Each role sees a subset. |
| My Work | Everyone | My responsibilities, My calendar, Daily Report, Units & work orders (Map, Calendar, Make-ready board, Lists), Problem units, Down to the Details (walk, checklists, guide), plus team pages (playbooks, guides, Core Walks, Funnel Guides) |
| Learning | Everyone | My Journey, Onboarding Checklist (first-day lock), First 90 Days, Cortland Core, EDGE, Leaders Boot Camp |
| My Goals | Everyone | TalentQuest-style goals and courses, Kingsley, One-on-ones, My Legacy Journey (concept preview) |
| My Tool Box | Everyone | Team apps plus Viva Engage and Help Desk |
| Our Culture | Everyone | The CODE, values, Dress to Impress, Associate Resource Groups |

## Recent decisions (Dec 3 to Dec 9)
- No password for the MD and DO dashboard. Leaders open signed in by role.
- Community Map, Work Orders and the Daily Report moved under My Work. They are no longer top tabs.
- Units & work orders combines the map, make-ready board, open work orders and ready to lease, and adds a calendar view.
- Down to the Details combines the walk, the CR or Service checklists, and the guide.
- My calendar holds one-on-ones, learning, refreshers, Pre-close and AME, vacant walks, check-ins, move-outs and Core Walks.
- Pre-close and AME use the SharePoint accounting close calendar. CGI communities are assumed to be Regular Close; Blackstone follows Early Close.
- Work Orders access: Leasing, CM, Senior CM, CRM, RS, ART, ADO, DO, MD. Problem units: managers, leaders and service only.
- The real Facilities Dashboard replaced the rebuilt one. Service shifts from the Daily Report don't pass to it yet.
- The RS edition of Cortland CORE Guided Notes is the CORE guide for everyone.

## Open questions for the owner
1. The user's last request was cut off: "My calendar needs to include the 1:1, learning, an…". Ask what else belongs on it.
2. Confirm CGI communities follow Regular Close, and what the ARA calendar uses for Pre-close.
3. The EDGE class catalog (the titles on My responsibilities are placeholders).
4. Hosting and sign-in for a real pilot: SharePoint or an internal web server, Microsoft SSO, IT owner.
5. Live data: Cortex service account, the TalentQuest scheduled report location, Graph access for one-on-ones.
6. Whether CORE Guided Notes should be RS and ART only.
7. From the Facilities Dashboard (see docs/source-notes):
   - the Google Maps key
   - the Coupa import template
   - site maps for Ponce, Oleander, Buckhead Village and Woodlands
   - the North Druid Hills map
   - the Brooksedge address list
8. Whether Core Walk follow-ups should feed the Facilities Fire, life safety & systems tab.

## Suggested next steps in Claude Code
1. Put this folder in a private GitHub repo. Keep `dist/` out of git (see `.gitignore`).
2. Remove the dead page code in `33-facilities-rebuilt-old-helpers.js` and keep the helpers other files use.
3. Move sample data (`ONE`, `CLOSE_CAL`, Cortex snapshots) into `data/` files, so a live loader can replace them one at a time.
4. Pick hosting and add Microsoft sign-in. Replace "Preview as" with the signed-in role, and keep it as an admin-only preview.
