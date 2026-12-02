# Final UI conversion: agent-identity-academy-LAB

Date: 2026-12-02

Canonical source: AI-DEMO-Standalone `main` `da1b968c1eb3b4824cc2a685fb261a6a5669a052` (open #865/#868 changes deliberately excluded).

Classification: agent run **none** · business story **yes, the thirteen-lesson reel** · Story mode **no** · video take/e2e **none**.

State: **CONVERSION IN FLIGHT — browser evidence review, publication and independent exact-head review pending. Owner visual acceptance remains separately required.**

- [x] **B0 — Scope and baseline.** Only this app in its `final-ui/convert` worktree changed, based on `5ad5d5c`. The thirteen lessons, five lifecycle stages, movie reel, evidence/claim diffs, diagrams, presenter, help, talk-track, reset, Shelf/VerifyMark and Mock/Real API remain. AirGuard Airlines is the default. The four packs remain available through the existing `loadCast` API; there was no vertical-selection browser control to preserve or invent. Agent-run, Story mode and recording criteria are N/A: those features do not exist in this lab.
- [x] **B1 — Palette and shared packages.** Applicable TopMenu, ModeModal, diagram-kit, FloatingDialog, HelpDialog, standalone-ui and th-bridge production files are byte-identical to the named canonical revision, including the diagram-kit component/CSS/JS trio (14 applicable production files in the comparison). Pin files were regenerated from their copied bytes. The local VerifyMark stays unchanged and its T5 advisories are handled by existing app-owned typography overrides, not a shared-file exception. No shared component, dependency or palette was added.
- [x] **B2 — Header and responsive layout.** The canonical TopMenu owns server-backed Mock/Real, Present, Talk track, Help, one View menu, Reset, version/release notes, and Shelf/VerifyMark through `extra`. Theme and text-size controls exist only in View/menu-sheet. Desktop/tablet Lessons and Journey links have separate anchors; the phone sheet retains both. The lifecycle is stacked at narrow widths, the thirteen-lesson rail stacks below 1040px, and wide reel/evidence/diagram content remains inside its own scrolling regions.
- [x] **B3 — Honest modes.** Shared ModeModal replaces the old opening banner. Mock states that every value is simulated; Real states that switching its label still leaves the same simulation and never calls a tenant. `POST /api/mode` accepts exactly `{source:"mock"|"real"}`; without opt-in Real the production response is 409 and the control is disabled. No tenant or live-mode path was added or used.
- [x] **B4 — Existing story and evidence.** AirGuard Airlines remains the default; all thirteen lessons and their original story, actors, products and mock claims are unchanged. Neutral selection, shared notices/chips/cards, 13px floor and readable code/evidence styles replace the old palette. Claim changes remain visible in their three-column table. No new GatewayTrace or unrelated API-call component is introduced: its absence is a pre-existing repository conformance issue, not a conversion regression.
- [x] **B6 — Agent run and Story mode.** N/A. Neither feature was added. Canonical `diagramKit.test.js` remains byte-identical and runs normally; only its one optional Agent-run topology case becomes `it.todo` in Vitest, with a deliberately throwing import stub. Production builds do not use that test-only transform.
- [x] **B7 — Takes and video.** N/A. No recorder or video release exists.
- [x] **B8 — Automated verification.** Local execution is disclosed after `air-test` could not resolve `curtiss-macbook-air.local`.
  - `npm test`: **52 server + 101 web + 19 packaging = 172 passing, plus exactly one optional Agent-run todo**. All nine web test files ran.
  - `npm run build`: **224 modules**, `index-DHweG1bl.css`, `index-BUGQjLHx.js`. `content-pack` and `talk-track` regenerate successfully; all fourteen diagram documents regenerate without tracked drift.
  - `npm run doctor`: every content, Mock, binding, port-allocation and netguard check passes; only `port-free` fails because the owner's pre-existing container is listening on 7831. That container was not stopped or altered.
  - Enforced UI-pattern scan: **1/1 page clean**, zero failures. Canonical VerifyMark has three reported T5 advisories. Enforced pin/history, canonical standalone stylesheet/hash, CSS, no-AI-attribution and `git diff --check` checks pass. The only CSS notes are reported canonical token/fallback/id observations.
  - `check-drift.sh`: canonical stylesheet, VerifyMark, CSS and repo-standard checks pass except the same **two pre-existing baseline README checks** (`Run from a clone`, `What to do if the port is taken`). These and the previously reported GatewayTrace conformance issue were not silently repaired as unrelated UI work.
- [ ] **B9 — Production browser verification; evidence review pending.** An isolated no-environment production container has no host port and is reached only by the owned verification browser on `http://server.local.ping-devops.com:7831/`; it uses a read-only root, dropped capabilities and non-root user. No owner container or external tenant is used. `/api/info` reports Mock/disabled Real and the disabled Real POST returns 409.
  - The production workflow covers all thirteen selected lesson headings and their corresponding diagrams, claim changes, reel bounds and stepping, diagram simulation/details/reset, presenter and its P shortcut, help/release-notes Escape, talk-track, Reset and Shelf/VerifyMark. Theme and text size use the single View control on desktop/tablet and its sheet copy on the phone; keyboard focus restoration and the remaining phone tools are exercised. Reduced-motion and regular-motion captures use 1600/1280/900/768/375 in light/dark, and axe WCAG A/AA/2.1 AA runs cover desktop/phone × light/dark.
  - All screenshots are external under `/private/var/folders/mr/z8wwjmr13c30csw2p9btb1q00000gp/T/opencode/final-ui-five/identity-academy/screenshots/`. Signal collection is pending; visual acceptance is not claimed.
- [ ] **B10 — Independent review.** Pending an implementation commit, saved exact three-dot patch and a separate read-only review through the existing authenticated OpenCode service. A fresh archived `explore` review session passed its readiness check; no credentials were copied and no failed provider call is review evidence.
- [ ] **B11 — Report and draft publication.** Pending. The PR will remain draft and **NOT COMPLETE** until evidence and review are resolved; owner visual acceptance and merge remain separate. No merge, deployment, shared-source edit or submodule pin is authorized or performed.

## Regression evidence

Final-UI shell tests required the shared Mock/Real and one View/text-size treatment, plus distinct Lessons/Journey anchors in both navigation copies. Production checks initially exposed two diagram-race causes: an old request could resolve after a later lesson request, and React could retain the previous `LessonDiagram` instance on backward navigation. The request guard and lesson-keyed mount are narrowly scoped in `App.jsx`; their delayed-response regression failed before the fixes and the focused suite passes afterward.

A production regression also found that the advertised P shortcut did not toggle Presenter after dismissing the opening modal; the added test failed before the keyboard handler and passed afterward. Modifiers and typing targets are excluded. The corrected 13-test focused suite and the complete 101-test web suite both pass.

Browser-harness corrections are not application fixes: off-screen reel frames are deliberately reachable inside the horizontal scroll region; phone tool actions use the visible menu sheet rather than hidden desktop buttons; lesson-to-diagram assertions wait for real state transitions instead of assuming synchronous fetch completion.

## Parked / limits

1. Canonical VerifyMark typography advisories and the two baseline README conformance failures remain outside this lab-only UI change; no shared-file or unrelated repository semantics were patched.
2. The optional Agent-run topology case is the sole explicit todo; all 24 applicable canonical diagram-kit cases run. There is no new topology feature.
3. Real console interaction, a real screen reader, multiple browser engines, export/import and Story/Agent-run workflows are N/A or not claimed; Chromium/axe/geometry checks are not a real screen-reader test.
4. Visual inspection, owner visual approval, exact-head independent review and draft publication remain to be completed before any completion claim.

No new durable cross-app rule is promoted. The diagram race is handled locally; promoting a reusable shared rule would require a separately reviewable canonical change and must not weaken the saved-patch review or vendored bytes.
