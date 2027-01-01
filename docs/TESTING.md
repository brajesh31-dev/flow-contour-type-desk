# Test strategy

Independent cell-mask scan checks all 36 configurations, 2,400 predicted positions and exact per-line occupancy. Actual Chromium at four widths and two motion settings checks computed float/shape-outside, every measured chip rectangle, native keyboard/touch, draft/undo/reset, archived preset readiness, local GET-only and strict page overflow. ## Local reproduction

Run `npm test` with the Node version in the workflow. To reproduce the browser matrix install the exact pinned Playwright package shown in the README, set `CHROMIUM_PATH` to an installed Chrome binary, then run `npm run test:browser`. The test server uses the repository Pages prefix, restricts file responses to known site paths, produces an actual 404 for unknown routes and rejects unexpected external or non-GET requests.

## Independent predictions

An independent scan traverses each physical cell row-by-row, masking the known silhouette (in units of 16px) on the active side. It stops after the requested number of chips and predicts each position and line count; no UI source code is consulted to set coordinates. Another review of the published model checks the Cartesian product of 3 shapes × 2 sides × 2 widths × 3 counts. Across 36 states and 2,400 chip positions, it compares each x and y with independently enumerated available cells, checks cell alignment, verifies no duplicate positions and verifies per-line occupancy. It also checks six invalid inputs, including invalid shape keys. This recorded 9,946 assertions.

## Browser contract

For each of four viewport widths 320/390/768/1280 at both reduced and ordinary motion:

1. Open five non-bench canonical pages, require successful HTTP responses, decode every main image, check document fit.
2. Open default native Steps bench and compare actual CSS float, actual non-empty shape-outside, every chip's measured x/y/w/h relative to board against an independent expectation.
3. Use keyboard to stage a right-float draft. No applied chip may move yet; tap Apply at small viewports or click otherwise.
4. Apply Rectangle/right/256/96, then Slim/right/256/96. Compare exact line counts and native positions.
5. Undo to Rectangle and Reset to default Steps. Verify measured grid and receipts after each.
6. Open the fixed Slim archive preset, verify actual flow; request a missing path with 404 and no horizontal overflow.
7. Assert no page errors and no unexpected network requests.

The visual receipt and computed DOM measurements are not the same evidence. Test assertions use actual native rectangles for each chip, not the app's expected label or illustration alone.

## Recorded source evidence

- Exact source [cb984d3](https://github.com/brajesh31-dev/flow-contour-type-desk/commit/cb984d3be6ed9a9179fbb19bf76bc462004113d9).
- [Pages 53192581473](https://github.com/brajesh31-dev/flow-contour-type-desk/actions/runs/53192581473), verify job 164721124778 passed both Node tests and all eight native journeys, deploy 164721308410 succeeded.
- [CodeQL 53192581432](https://github.com/brajesh31-dev/flow-contour-type-desk/actions/runs/53192581432), JavaScript job 164721124700 scanned 4/4 JS and 2/2 Actions files; Actions job 164721124510 scanned 2/2; both results uploaded.
- Direct live bench at 1348px viewport: Steps/left/224/64 produced 8,8,10,10,12,12,4. Changing all four draft selectors left the 64-chip receipt unchanged. Apply Slim/right/256/96 produced 12,12,13,13,15,15,16 expected and measured; Undo restored the original. Rectangle/left/224/64 gave 8,8,8,8,8,8,14,2. Reset restored 64/7 lines. Document width matched scroll width and no site-origin console error observed.
- At source checkpoint GitHub displayed 0 open vulnerabilities, malware, code and secret alerts, one main branch, zero open PRs/issues. This is not a claim that no latent issues exist.

Future changes must be reverified with the real source, local model and hosted browser/code checks. Dates and run identifiers here refer to the initial source checkpoint, not later evidence-only commits.

