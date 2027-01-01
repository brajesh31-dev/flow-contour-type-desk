# Flow Contour Type Desk

An original editorial graphic study and genuine CSS shape-outside proof. Numbered, fixed-size inline chips wrap around a native clipped float; the browser determines all chip positions.

![Original flow contour specimen](site/art/cover.svg)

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

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent grid cell scan verifies all36 configurations and 2,400 expected chip positions. Eight hosted Chromium journeys measure actual native float/shape-outside and every chip rectangle, exact row receipts, keyboard/touch, draft/undo/reset, archive readiness, local GET-only and responsive overflow. Hosted pending.

## Scope

Original graphic specimens and code. W3C CSS Shapes technical reference. No private records, uploads, analytics, persistence, external submissions, physical guidance or font-measurement claims. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
