<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 64× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 55× | 56× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 52× | 53× | `GET /assets/:hash.js` | More requests |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/useCanvasTheme-Cyfjbneb.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/useCanvasTheme-Cyfjbneb.js` | Removed request |
| ℹ️ | filter · search a word | Requests | 1× | 0× | `GET /assets/useCanvasTheme-Cyfjbneb.js` | Removed request |
| ℹ️ | memo · open a memo | Requests | 1× | 0× | `GET /assets/useCanvasTheme-Cyfjbneb.js` | Removed request |
| ℹ️ | memo · open another memo | Requests | 1× | 0× | `GET /assets/useCanvasTheme-Cyfjbneb.js` | Removed request |

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +12%) | 14.5% |
| ✅ | home | Main-thread CPU | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−9% … +4%) | 10.0% |
| ✅ | filter | Main-thread CPU | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +8%) | 14.5% |
| ✅ | memo | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −1.2 MB/loop (−2.1 … −0.2); base +6.4 MB/loop, PR +5.6 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5109ce434d9ac421e651088f442663900fb765e6` at merge base `5109ce4`; PR: `e288db4290e26b2a4d3a5e2a1533159000449cf9` at `e288db4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 13 s · raw samples: `result.json in the pairrun-results artifact`
</details>
