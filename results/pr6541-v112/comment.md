<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/map-pin-cnnmmabi.js` | New request |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/map-pin-cnnmmabi.js` | New request |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/map-pin-cnnmmabi.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/map-pin-cnnmmabi.js` | New request |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/map-pin-cnnmmabi.js` | New request |
| ℹ️ | home · open home | Requests | 65× | 64× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 65× | 64× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · search a word | Requests | 65× | 64× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open a memo | Requests | 56× | 55× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open another memo | Requests | 53× | 52× | `GET /assets/:hash.js` | Fewer requests |

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | −2% (±0 ms) (−7% … +2%) | 12.9% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−4% … +9%) | 10.5% |
| ✅ | filter | Main-thread CPU | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−6% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−5% … +2%) | 5.5% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−6% … +2%) | 10.0% |
| ✅ | memo | TTFB | +7% (±0 ms) (−1% … +17%) | 24.5% |
| ✅ | memo | Main-thread CPU | −1% (−5 ms) (−4% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −3% (−1 ms) (−11% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.4 … +0.2); base +6.3 MB/loop, PR +6.3 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `edc41ecda4fd4e1cfd994839fb867d450dd722cf` at merge base `edc41ec`; PR: `b414a30e026b0252231330204591720c874b482e` at `b414a30`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
