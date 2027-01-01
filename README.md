# Flow Contour Type Desk

An original editorial graphic study and genuine CSS shape-outside proof. Numbered, fixed-size inline chips wrap around a native clipped float; the browser determines all chip positions.

![Original flow contour specimen](site/art/cover.svg)

**[Open the live Flow Desk](https://brajesh31-dev.github.io/flow-contour-type-desk/bench.html)** · [Original specimen archive](https://brajesh31-dev.github.io/flow-contour-type-desk/work.html) · [Method](https://brajesh31-dev.github.io/flow-contour-type-desk/method.html)

## Contents

- [Interaction](#interaction)
- [Model](#model)
- [Worked specimens](#worked-specimens)
- [Implementation map](#implementation-map)
- [Verify](#verify)
- [Verification checkpoint](#verification-checkpoint)
- [Scope](#scope)

## Interaction

Choose rectangle, steps or slim steps, float left/right, board width224/256 CSS px and count40/64/96 chips. Apply commits bounded CSS state; Undo restores up to20 prior settings, Reset restores Steps. Four archive presets provide different native arrangements.

## Model

| Profile | First two rows | Next two | Last two |
| --- | --- | --- | --- |
| Rectangle | 96px | 96px | 96px |
| Steps | 96px | 64px | 32px |
| Slim | 64px | 48px | 16px |

Board line-height20px. Each actual inline-block chip is16×20px with explicit break opportunity. The floated box is96×120 and the CSS shape-outside polygon determines the exclusion area; clip-path uses the same polygon visually. Transitions occur 1px before row boundaries, retaining the wider exclusion on the preceding line and avoiding shared-boundary ambiguity. Right side uses mirrored geometry. After six rows there is no float exclusion.

```mermaid
flowchart LR
 A[Local draft] --> B[Apply]
 B --> C[Native float and shape-outside]
 C --> D[Actual inline chips]
 D --> E[DOM rectangles and row counts]
 B --> F[Independent expected occupancy]
 E --> G[Agreement receipt]
 F --> G
```

The model predicts expected positions from bounded bands; never assigns individual rendered chip coordinates. DOM measurements are read relative to the board. Neutral fixed chips only, not arbitrary font or text wrapping.

## Worked specimens

At the reset configuration, the board is 224 CSS px wide: fourteen possible 16px chip positions across any unrestricted line. The coral float uses six cells for the first two lines, four for the next two and two for the last two. After six lines the full fourteen cells are available. The first 64 chips therefore occupy 8, 8, 10, 10, 12, 12 and 4 positions, not seven equally spaced rows. The live bench calls the browser to lay out each chip and prints measured occupancy as a separate line.

| Shape / float / width / count | Measured row sequence | Interpretation |
| --- | --- | --- |
| Steps / left / 224 / 64 | 8, 8, 10, 10, 12, 12, 4 | Growing capacity as the silhouette recedes. |
| Slim / right / 256 / 96 | 12, 12, 13, 13, 15, 15, 16 | Six constrained lines, then unrestricted line. |
| Rectangle / left / 224 / 64 | 8, 8, 8, 8, 8, 8, 14, 2 | Fixed six lines followed by the full board. |

![Steps specimen](site/art/steps.svg)
![Slim specimen](site/art/slim.svg)

The reading order remains ascending from one through the chosen count. Right-contour mode changes the float's side, not the sequence order: chips continue left to right in allowed cells. The clipped silhouette and exclusion polygon share the authored geometry, but the placement comes from CSS's float algorithm and genuine inline break opportunities.

### State transitions

The select controls only stage a local draft until Apply. A different valid state stores the previous applied settings in a bounded stack; identical settings do not create a duplicate history entry. Undo restores the previous state and all inputs. Reset clears history and restores Steps / left / 224 / 64. Four exact preset keys are accepted from the archive query; unknown query keys do not inject markup, alter paths or persist data. Numeric chips use native text content, not external or visitor-supplied prose.

### Why the specimen is finite

The purpose is to make native layout testable and legible, not provide an arbitrary typography estimator. Every chip is exactly 16×20 CSS pixels. Width, shape, side and count are finite. The step transitions deliberately lie just inside row boundaries so the line band has an unambiguous widest intersected region. Actual fonts, letter spacing and arbitrary polygons are outside this artifact's scope. A better result is one that matches the independent model and the actual DOM, rather than one that resembles a predetermined screenshot.

## Implementation map

| Source | Responsibility |
| --- | --- |
| [site/model.mjs](site/model.mjs) | Pure bounded profile validation, expected occupancy and points. |
| [site/app.mjs](site/app.mjs) | Native controls and history; bounded specimen rebuild; measured rectangles, receipt. |
| [site/style.css](site/style.css) | Original blue/coral graphic system; actual CSS float and shape-outside, 16×20 inline chips. |
| [site/bench.html](site/bench.html) | Accessible labels, native selects, buttons, diagram and status. |
| [tests/model.test.mjs](tests/model.test.mjs) | Independent finite cell oracle. |
| [tests/browser.cjs](tests/browser.cjs) | Native float/shape/rectangles, history, keyboard, touch, archive and 404. |
| [Pages workflow](.github/workflows/pages.yml) | Pinned verification gate, artifact and deploy. |
| [CodeQL workflow](.github/workflows/codeql.yml) | JavaScript/TypeScript and Actions analysis. |

The runtime is static and dependency-free. Playwright is only a development/test tool; the deployed artifact is the site directory, not node_modules or private data. See [schema and limitations](docs/MODEL.md), [accessibility](docs/ACCESSIBILITY.md) and [design notes](docs/DESIGN.md).

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent grid cell scan verifies all36 configurations and 2,400 expected chip positions. Eight hosted Chromium journeys measure actual native float/shape-outside and every chip rectangle, exact row receipts, keyboard/touch, draft/undo/reset, archive readiness, local GET-only and responsive overflow. The initial exact-source hosted test and deployment passed; see the verification checkpoint below and the [expanded test procedure](docs/TESTING.md).

## Verification checkpoint

Recorded 1 January 2027 UTC for exact source [cb984d3](https://github.com/brajesh31-dev/flow-contour-type-desk/commit/cb984d3be6ed9a9179fbb19bf76bc462004113d9), before the evidence-only changes to this README and testing guide.

| Check | Result |
| --- | --- |
| Source model | Two Node tests passed; all 36 configurations and 2,400 chip positions. |
| Separate published-model review | 9,946 assertions: independent board-cell occupancy, exact x/y, alignment, row length, uniqueness and invalid-value checks. |
| Native browser | [Pages 53192581473](https://github.com/brajesh31-dev/flow-contour-type-desk/actions/runs/53192581473), verify job 164721124778; all eight actual native journeys, artifact and deploy 164721308410 passed. |
| CodeQL | [53192581432](https://github.com/brajesh31-dev/flow-contour-type-desk/actions/runs/53192581432), JavaScript job 164721124700 scanned 4/4 JavaScript and 2/2 Actions files; Actions 164721124510 scanned both workflows; results uploaded. |
| Direct deployed check | 1348 CSS px viewport: initial 64 chips / 7 lines, draft kept existing geometry. Applied Slim/right/256/96 gave 12,12,13,13,15,15,16 actual; Undo, Rectangle variant (64 / 8 lines), Reset verified. No site errors or document overflow observed. |
| GitHub | Main only, zero open PRs/issues and four displayed open security alert counts zero at this checkpoint. |

The browser harness uses four widths (320,390,768,1280) and both motion preferences. It tests genuine measured rectangles and computed float and shape-outside separately from the displayed status. It also checks local-only GET requests and image decode. The directly deployed check is separate, not a replacement for the hosted evidence. This is bounded educational validation, not full browser compatibility, font calibration or proof of no possible vulnerabilities.

## Scope

Original graphic specimens and code. W3C CSS Shapes technical reference. No private records, uploads, analytics, persistence, external submissions, physical guidance or font-measurement claims. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
