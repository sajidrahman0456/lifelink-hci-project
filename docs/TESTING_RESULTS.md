# LifeLink - Verification and Testing Status

This file separates automated checks completed during project preparation from checks that must be performed after extracting the ZIP in the target VS Code/browser environment.

## Checks completed

| Check | Method | Result |
|---|---|---|
| JavaScript syntax | `node --check app.js` | **PASS** - no JavaScript syntax errors reported. |
| HTML structure and duplicate IDs | `python docs/verify_project.py` | **PASS** - 44 unique HTML IDs found. |
| Local linked assets | `python docs/verify_project.py` | **PASS** - local HTML asset references resolve. |
| JavaScript-to-HTML ID references | `python docs/verify_project.py` | **PASS** - checked direct ID selectors resolve to existing elements. |
| Responsive and reduced-motion declarations | `python docs/verify_project.py` | **PASS** - mobile breakpoint and reduced-motion rule found. |

These checks validate syntax and selected project structure. They do **not** prove that every interactive flow works in a live browser.

## Manual browser checks - complete after extraction

Run the website using the README instructions, then record the actual result for each item. Do not mark an item as passed until you have performed it in the browser.

| ID | Task to verify | Result / notes |
|---|---|---|
| M01 | Open the dashboard and confirm sample statistics and navigation display. | Pending |
| M02 | Search donors by blood group and city; confirm the result list changes. | Pending |
| M03 | Clear donor filters and confirm the directory returns. | Pending |
| M04 | Open and close a donor contact dialog, including using Escape. | Pending |
| M05 | Submit a complete demo donor profile and confirm it appears in the directory. | Pending |
| M06 | Submit a complete demo blood request and confirm it appears on the request board. | Pending |
| M07 | Filter the request board and mark a demo request fulfilled. | Pending |
| M08 | Try an incomplete form and confirm helpful validation appears. | Pending |
| M09 | Search for a value with no matches and confirm the empty state is understandable. | Pending |
| M10 | Check navigation, cards, and forms at a narrow/mobile viewport. | Pending |

## Three-participant usability study - pending

The required user study has **not** been conducted as part of this build. Recruit three real participants, ask each to complete the same tasks, and record completion, hesitation, errors, comments, and satisfaction ratings in `usability_testing/Usability_Test_Record_Template.docx`. Use `usability_testing/PARTICIPANT_TESTING_GUIDE.md` to moderate the sessions. Add only real observations to the report, implement at least one improvement based on observed feedback, and retest that interaction.

## Included visual assets

The PNG files in `docs/screenshots/` are **static layout previews** generated from the project markup and styles. They are not captures of a live browser session. Capture fresh screenshots of the running website after you launch it locally and replace or supplement these previews before submission if your instructor expects runtime screenshots.
