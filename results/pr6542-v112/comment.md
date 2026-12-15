<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 55× | 56× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 52× | 53× | `GET /assets/:hash.js` | More requests |
| ❔ | home | TTFB | 1 ms | 1 ms | +15% (±0 ms) (±0% … +52%) | Inconclusive |
| ❔ | filter | LCP | 408 ms | 420 ms | +3% (+13 ms) (±0% … +7%) | Inconclusive |
| ❔ | memo | TTFB | 1 ms | 1 ms | +5% (±0 ms) (−7% … +18%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/MemoViewContext-i_wbyicx.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/MemoViewContext-i_wbyicx.js` | Removed request |

…and 3 more in the raw results.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+12 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | home | Main-thread CPU | −1% (−4 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | TTFB | +14% (±0 ms) (+3% … +26%) | 28.4% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−2% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (−1% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−1 ms) (−4% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−3% … +6%) | 10.0% |
| ✅ | memo | Main-thread CPU | −2% (−8 ms) (−4% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−3% … +9%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−1.6 … +1.6); base +6.3 MB/loop, PR +6.7 MB/loop | 2.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `09e97616ed61eff49e09d255fd71d11baa9498b2` at merge base `09e9761`; PR: `f52bfe74d4b00e96ca788219cb9f74ea7b6cbe93` at `f52bfe7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
