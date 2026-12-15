# DAR Daily Entry, Portfolio (TEST_13): brief

**File:** `DAR Daily Entry - Portfolio TEST_13.html` (about 0.8 MB). It's a single self-contained page with no outside links, so it opens from a file, SharePoint or Teams. The Facilities Dashboard copies its theme from this file, and its schedule sends service shifts to the dashboard.

## Who it's for
- **Community office teams:** they enter the daily report.
- **Community managers:** they build schedules and set up their teams.
- **DOs and the MD:** they use the portfolio view, covering about 38 communities in Atlanta and Ohio.

## What's on it
- **Pick your community** to load that community's team, schedule and numbers. A new-hire intake ("I'm new here") adds people to the schedule.
- **Enter the day:**
  - occupancy and 30/60-day projections
  - the tour funnel
  - leases, cancels and denials, and closing ratio
  - retention lines
  - results by person
  - responsiveness (unanswered reviews and questions)
  - incentives, narrative and shout-outs

  Submit opens the daily email with a DAR-DATA line.
- **Week summary:** goal race, leasing leaderboard, badges, past reports, the race to the end of the month, and the shout-out wall.
- **Manager view** (manager password):
  - team setup, including a paste-from-Excel option
  - office hours, teams and shifts
  - lunch and hours rules
  - the schedule builder
  - the final monthly schedule email to the team and DO, which carries service shifts for the Facilities Dashboard
- **Team calendar:** a read-only schedule for everyone.
- **DO / MD view** (DO or MD password):
  - occupancy vs goal
  - the leasing race
  - team status
  - the revenue call board and its recap emails
  - a team board for announcements, kudos and questions
  - history and the support team list

## Where its data comes from
- **Built in:** the community list, pre-filled from a Cortex/OneSite pull (occupancy and budgets), and support team names.
- **Entered daily** by each office team.
- **Storage:** saves in each person's browser. Emails carry a DAR-DATA line (`DAR-DATA::base64(JSON)::END`) for automation. Its report types are Daily, Schedule and CallRecap.

## Open questions
1. **Passwords:** manager and DO/MD passwords are test-only and checked in the browser. They need to move to Microsoft sign-in in the live version.
2. **Hosting:** SharePoint lists, and the Power Automate flow that reads the DAR-DATA lines. This is shared with the Facilities Dashboard decision.
3. **Placeholder rows:** the DO group race shows placeholders for other communities until the 7 PM roll-up exists.
4. **Data refresh:** how often the pre-filled occupancy numbers get pulled again.
5. **Live-version decisions:** the GOAT acronym, and whether Touring COE is mandatory (from the handoff open items).
