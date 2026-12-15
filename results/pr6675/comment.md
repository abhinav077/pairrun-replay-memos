<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-Bztrkioy.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-Bztrkioy.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-Djgytejh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-Djgytejh.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BVlOSgwy.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BVlOSgwy.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/WelcomeGuide-Ck--RetB.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/WelcomeGuide-Ck--RetB.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/index-knpNi_Yj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/index-knpNi_Yj.js` | Not compressed |

…and 46 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +1%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (+7 ms) (−1% … +3%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −8% (±0 ms) (−19% … +1%) | 44.3% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (±0 ms) (−3% … +7%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | +9% (±0 ms) (−3% … +21%) | 24.0% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.0 … +0.2); base +7.8 MB/loop, PR +7.3 MB/loop | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f3d233daf6245425560d62400737038e11800a8f` at merge base `f3d233d`; PR: `25e28a870a418164cc05508f587ce7170823a975` at `25e28a8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
