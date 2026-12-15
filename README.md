# The Cortland Companion

A role-based intranet home for Cortland associates. Everyone signs in with their Cortland account and sees the tabs, pages, checklists, tools and data for their role and community.

This folder is the source. `build.py` assembles it into one self-contained HTML file, the same file published as the claude.ai artifact "The Cortland Companion" (claude.ai/artifact/BGMYHK2U6GhwVgdiVmvpQA).

## Quick start

```
python3 build.py              # light build: dist/cortland-companion.html (13.9 MB, under the 16 MB artifact limit)
python3 build.py --full       # full build: dist/cortland-companion-full.html (29 MB, every PDF embedded, for hosting)
python3 tests/test_roles.py   # click every role, tab and page; fails on any JavaScript error
```

Open either file in a browser. Use "Preview as" in the top bar to switch roles.

Python 3 only. The test also needs Playwright: `pip install playwright && playwright install chromium`.

## What's where

| Folder | What it holds |
|---|---|
| `src/index.html` | Page shell: head, top bar, "Preview as" menu, tabs, page list. `@@...@@` markers are filled at build time. |
| `src/styles/` | CSS, one file per feature, joined in the order in `build.json`. |
| `src/js/` | The app, one file per feature, joined in order into one script. Order matters. |
| `src/js-tail/` | Two scripts that run after the app: the missing-PDF fallback (light build only) and the Cortex live-data and usage pilot. |
| `data/` | JSON loaded by the app: onboarding guides, Down to the Details guide index, Hub library, unit map data, responsibilities data. |
| `assets/img/` | Images (tool box icons, LHYL badges, guide art). `manifest.json` keeps their order. |
| `assets/pdf/` | 20 PDFs. Only `gd-core.pdf` goes in the light build; the full build has all of them. |
| `assets/embedded/` | Whole pages shown inside the Companion: the SAS, RS and ART playbooks, the Daily Report (MD Team Dashboard v22) and the Facilities Dashboard (TEST_1). |
| `tests/` | `test_roles.py`, the all-roles click-through. |
| `docs/` | Handoff, changelog and source notes. |

## Working on it

1. Edit the files in `src/`, `data/` or `assets/`.
2. Run `python3 build.py`, open `dist/cortland-companion.html`, and check the change in the roles it touches.
3. Run `python3 tests/test_roles.py`. It must finish with 0 errors.
4. Commit.

Read `CLAUDE.md` before changing code. It explains how pages are routed and the conventions every feature follows.
