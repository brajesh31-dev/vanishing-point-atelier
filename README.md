# Vanishing Point Atelier

An original fictional graphic drawing practice with a real one-point perspective geometry bench.

![Original receding room plate](site/art/cover.svg)

## Live drawing

Choose one of three horizontal vanishing positions, three horizons, three graphic focal scales and three far depths. Apply commits the draft, Undo restores up to 20 previous settings, Reset returns centered. Four archive specimens initialize distinct configurations.

The drawing uses an original plum-and-gold composition with a large actual SVG tiled floor, asymmetric control rail, quiet editorial archive and numerical receipt. Five corner-line rays meet at one actual vanishing point.

## Model

Let x ∈ {−2,−1,0,1,2}, z ∈ integers 2…depth. With point (vx,h) and scale f, project:

- Horizontal coordinate: vx + f×x/z
- Vertical coordinate: h + 2f/z
- Near width: 4f/2
- Far width: 4f/depth
- Far/near ratio: 2/depth

Adjacent projected rows form four quads per depth interval, painted back to front. The count is 4(depth−2) tiles and depth−1 vertex rows. Every fixed x lies on a ray to the point. All projected values fit the 480×300 viewbox over the bounded settings. Receipts round for display; SVG attributes retain actual numerical coordinates.

```mermaid
flowchart LR
 A[Local draft] --> B[Apply]
 B --> C[Project vertices]
 C --> D[Quads and guide rays]
 C --> E[Width and depth receipts]
```

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent homogeneous-coordinate oracle verifies all 81 settings, 2,835 vertices, 1,944 quads, convergence, widths and bounds. Eight hosted Chromium journeys verify actual SVG polygons and point list coordinates, positive geometry, rays, receipt, keyboard/touch, draft/apply/undo/reset, archive readiness, responsive overflow and no outside requests. The actual [Pages workflow 53179212803](https://github.com/brajesh31-dev/vanishing-point-atelier/actions/runs/53179212803) passed both model suites and eight browser journeys at source commit `dbcade02d014d34d4604e126568c47006808c2b0`. [CodeQL](https://github.com/brajesh31-dev/vanishing-point-atelier/actions/runs/53179212654) successfully analyzed JavaScript/TypeScript and Actions. See [verification evidence](docs/TESTING.md).

## Scope

Mathematical decorative drawings only. No real room measurements, camera calibration, engineering, navigation or physical guidance. No uploads, user records, analytics, persistence or external submissions. All artwork and source independent and original. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Visit the drawing room

[Open the interactive drawing](https://brajesh31-dev.github.io/vanishing-point-atelier/bench.html) or browse the [original artwork studies](https://brajesh31-dev.github.io/vanishing-point-atelier/work.html).

The centered specimen starts on the decorative page with 24 visible projected tiles and seven vertex rows. The stage is a plum field bounded by a fine double rule; warm alternating tiles recede into a luminous point, and the horizontal dashed guide makes alignment visible. A narrow rail holds the four independent settings while the receipt stays below the drawing.

1. Change the point or depth. The existing drawing stays unchanged until Apply, so a draft choice never silently modifies the committed study.
2. Move the point to 280, horizon 85, focal scale 180 and far depth 10. Apply creates 32 tiles and nine rows. The near/far width receipts become 360.00 and 72.00 graphic units, with the displayed ratio 0.200.
3. Undo returns the centered 24-tile state. Try a far depth of six with the centered settings: the applied drawing shows 16 tiles, five rows and far width 100.00 graphic units.
4. Reset restores the original centered settings, guide and receipt. Archive plates provide four art-study starting configurations.

## Visual and interaction design

The project uses a single large drawing instead of a collection of generic cards. Color gives tiles alternating rhythm; the numerical receipt and guides independently communicate selected settings. The SVG is generated from the current applied decorative coordinates; it is not a static illustrative image pretending to react. Native labeled selects and buttons preserve keyboard control. The source uses no runtime library.

The studio illustrates a bounded fictional composition, not a physical room, calibrated photograph, measured scene or engineering tool. The displayed coordinates are graphic units only, and rounding of the receipt does not define measurement precision. No cameras, device sensors, geographic data, file imports, tracking, persistence or external services are involved.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Pure bounded decorative vertex and tile model |
| `site/app.mjs` | Native draft controls, reversible state and SVG rendering |
| `site/bench.html` | Interactive art stage, settings rail and applied receipt |
| `site/work.html` | Illustrated original archive and preset links |
| `site/art/` | Seven original vector illustrations and mark |
| `tests/model.test.mjs` | Exhaustive bounded model oracle |
| `tests/browser.cjs` | Actual SVG and interactive browser journeys |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
