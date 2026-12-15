<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/createLucideIcon-Uvvtnlbo.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/createLucideIcon-Uvvtnlbo.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | New request |
| ⚠️ | memo · open a memo | Compression | not requested | not compressed | `GET /assets/createLucideIcon-Uvvtnlbo.js` | Not compressed |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | New request |
| ❔ | memo | TTFB | 1 ms | 2 ms | +10% (±0 ms) (±0% … +15%) | Inconclusive |
| ℹ️ | home · open home | Requests | 65× | 64× | `GET /assets/:hash.js` | Fewer requests |

…and 4 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+10 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−11% … +11%) | 15.8% |
| ✅ | home | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +3% (±0 ms) (−4% … +13%) | 18.4% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−2% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.6 … +0.4); base +5.8 MB/loop, PR +6.2 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fc62c06224fc0208d0791e965fcc388a457fe223` at merge base `fc62c06`; PR: `efbec2b50d043964a4d7a7c80072a8d4bb9bd8d3` at `efbec2b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
