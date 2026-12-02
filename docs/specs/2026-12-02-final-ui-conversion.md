# Agent Identity Academy final-UI conversion

**Status:** draft  **Owner:** curtismu7  **Tier:** 2

## Goal
Bring the existing Agent Identity Academy to the approved final UI standard while preserving its thirteen lessons, educational narration, evidence, mock-only behavior, and all existing controls.

## Acceptance criteria
1. Vendor current package files byte-for-byte from canonical AI-DEMO-Standalone `main` `da1b968c1eb3b4824cc2a685fb261a6a5669a052`, regenerate pins with the package commands, and leave all current vendored production files equal to canonical.
2. Use the shared final-UI header and honest opening mode dialog with no duplicate theme/text controls. Preserve the existing Mock/Real API and disabled-Real behavior: there is no live tenant path or newly functional Real engine.
3. All thirteen lessons, lifecycle stages, movie/reel navigation, evidence/claim drawers, diagrams, reset, presenter, help, talk-track, vertical and shelf controls keep working. Sequence/story content and mock-claim labels remain honest. Default text visibly names AirGuard Airlines.
4. Use canonical palette, status and message patterns, neutral selection, readable type, accessible focus and responsive layout at 1600/1280/900/768/375 in both themes. No key content, controls, captions, or evidence is clipped under the shell or overlays.
5. Tests, build, doctor/content-pack/talk-track, pin/CSS/pattern/conformance checks and isolated no-env Mock production browser verification pass or identify pre-existing baseline failures. Inspect screenshots and exercise keyboard and reduced motion.
6. Exact diff receives independent review. Draft PR and conversion record state evidence and residual limits plainly; owner visual approval and merge remain separate.

## Unhappy paths
- Empty/missing lessons, frames, diagrams or evidence fail honestly and never crash the viewer.
- A first/last frame cannot navigate out of bounds; Reset restores workspace/reel/diagram state.
- Disabled Real reports why and never contacts a tenant or silently changes displayed simulation.
- Long lesson text, names and claims wrap and remain readable; no content is truncated or fabricated.

## Out of scope
No new live engine, tenant calls, changed lesson/product semantics, diagrams content regeneration without need, recording, server/security-model changes, shared-source changes, deployment, container changes, submodule pin, merges, AI-DEMO2 or other labs. Do not import unmerged canonical PR #865/#868 deltas.

## Protected / must not break
Thirteen-lesson order/content, five lifecycle stages, mock-token labels, movie frame controls, claim diffs, diagram-studio data, per-visitor Reset, netguard, fixed-port safety, AirGuard default with four vertical packs, mode API including 409, generated docs invariant, and existing external links.

## Verification plan
Inspect baseline and features, then add failing-first tests for changed UI behaviors. Run all lab suites and gates using the disclosed local fallback if the Air is unavailable. Start only an owned isolated production Mock server, confirm `/api/info`, inspect all relevant screen sizes/themes with Playwright, exercise lessons and ordinary controls, and capture screenshots outside the repo. Save the exact patch for a separate skeptical reviewer; stop only the owned server and retain the clean worktree. No merge or deployment.
