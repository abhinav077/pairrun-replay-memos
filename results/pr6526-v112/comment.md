<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useSpaceQueries-FunEhwsq.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useSpaceQueries-FunEhwsq.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/useSpaceQueries-FunEhwsq.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/useSpaceQueries-FunEhwsq.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/useSpaceQueries-FunEhwsq.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/useSpaceQueries-FunEhwsq.js` | New request |
| ⚠️ | memo · open a memo | Compression | not requested | not compressed | `GET /assets/useSpaceQueries-FunEhwsq.js` | Not compressed |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/useSpaceQueries-FunEhwsq.js` | New request |
| ℹ️ | home · open home | Requests | 64× | 63× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 64× | 63× | `GET /assets/:hash.js` | Fewer requests |

…and 3 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+8 ms) (±0% … +3%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−11% … +7%) | 23.7% |
| ✅ | home | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | +2% (+2 ms) (−3% … +6%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−6% … +10%) | 15.8% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | memo | TTFB | +3% (±0 ms) (−6% … +13%) | 20.1% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.2 … +0.4); base +5.4 MB/loop, PR +5.4 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fe0458f6b2a0e483e1bec088211185248c32c6c0` at merge base `fe0458f`; PR: `df080a1416ced025ba3bafd19d1304fc114089e8` at `df080a1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
