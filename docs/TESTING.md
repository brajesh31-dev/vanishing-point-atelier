# Test strategy

Independent homogeneous oracle multiplies projected coordinates by depth to compare integer numerators, verifies convergence, bounds, 81 settings, 2,835 grid points and 1,944 quads. Eight actual Chromium journeys check SVG point-list coordinates within float32 tolerance, dimensions/positive width, five exact rays, receipts, draft stability, touch/keyboard, undo/reset, preset navigation readiness, local GET-only and overflow. 

## Verification evidence — 2027-01-01 UTC

Source commit tested: `dbcade02d014d34d4604e126568c47006808c2b0`.

| Gate | Result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/vanishing-point-atelier/actions/runs/53179212803) | Passed; verification job 164678818643, deploy job 164679121264 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × two motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/vanishing-point-atelier/actions/runs/53179212654) | JavaScript/TypeScript and Actions analysis passed and results uploaded |
| Independent additional oracle | 81 settings, 20,412 assertions of spacing, shared edges, graphical convergence, area consistency and width receipts |

The supplementary oracle independently verified the bounded geometry and checked actual tile adjacency against projected rows. It is validation of the fictional mathematical drawing, not a physical calibration or real-world guidance system.

## Actual public browser check

The deployed drawing room was opened in a real browser. The starting 24 polygons and six line elements matched the 24-tile/7-row receipt. Changing point, horizon, scale and depth produced a draft without moving the applied polygons or horizon. Apply rendered 32 polygons, guide ordinate 85 and near/far widths 360.00/72.00; Undo restored the original polygons and widths 300.00/75.00. Setting depth six rendered 16 polygons and far width 100.00; Reset restored the original drawing. The visible plum-and-gold plate, golden point, dashed guide and narrow control rail were inspected; there was no root overflow or application-origin console error.

Observed GitHub state at inspection: zero open dependency vulnerability, malware, code-scanning and secret-scanning alerts, main branch only, no open issues or pull requests. These counts do not constitute security certification.

## Reproduce the checks

Run `npm test` for the independent model suite. Install the pinned development-only browser tool as described in README, set `CHROMIUM_PATH` to an available Chromium executable, then run `npm run test:browser`. The browser fixtures use actual SVG point lists, receipts, reversible state, native keyboard and touch, original archive links and local GET-only route checks. The fixture uses no real scene, sensor, network service or personal data.
