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

Independent homogeneous-coordinate oracle verifies all 81 settings, 2,835 vertices, 1,944 quads, convergence, widths and bounds. Eight hosted Chromium journeys verify actual SVG polygons and point list coordinates, positive geometry, rays, receipt, keyboard/touch, draft/apply/undo/reset, archive readiness, responsive overflow and no outside requests. Hosted pending.

## Scope

Mathematical decorative drawings only. No real room measurements, camera calibration, engineering, navigation or physical guidance. No uploads, user records, analytics, persistence or external submissions. All artwork and source independent and original. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
