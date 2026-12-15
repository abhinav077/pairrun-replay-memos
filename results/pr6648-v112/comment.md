<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useRender-RaynaAmq.js` | New request |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/useRender-RaynaAmq.js` | New request |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/useRender-RaynaAmq.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/useRender-RaynaAmq.js` | New request |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/useRender-RaynaAmq.js` | New request |
| ℹ️ | home · open home | Requests | 64× | 63× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 64× | 63× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · search a word | Requests | 64× | 63× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open a memo | Requests | 55× | 54× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open another memo | Requests | 52× | 51× | `GET /assets/:hash.js` | Fewer requests |

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−10 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−17% … +6%) | 22.0% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | +7% (±0 ms) (±0% … +17%) | 29.2% |
| ✅ | filter | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | −10% (±0 ms) (−21% … ±0%) | 17.9% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.4 MB/loop (−1.1 … +1.5); base +6.8 MB/loop, PR +6.4 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `00557d417501b8b7ea4157231993089eddbc9b25` at merge base `00557d4`; PR: `e6cfee5d9ca6f0dc3eca9637ec0e531c2e09e606` at `e6cfee5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
