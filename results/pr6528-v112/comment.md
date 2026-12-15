<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 408 ms | 2,476 ms | +510% (+2,082 ms) (+506% … +516%) | Regression |
| ⚠️ | home · open home | Requests | 51× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 51× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 51× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 42× | 45× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 39× | 42× | `GET /assets/:hash.js` | More requests |
| ❔ | home | TTFB | 1 ms | 1 ms | +8% (±0 ms) (−6% … +26%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/map-pin-OEZFKNF_.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/map-pin-OEZFKNF_.js` | Removed request |
| ℹ️ | filter · search a word | Requests | 1× | 0× | `GET /assets/map-pin-OEZFKNF_.js` | Removed request |

…and 2 more in the raw results.

🖼️ **home:** LCP element `div.w-full.flex > div.relative.w-full > div.memo-content-root.mbe-root > p.mbe-block.mbe-paragraph` (the same on base)

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+6 ms) (±0% … +5%) | 10.0% |
| ✅ | home | Main-thread CPU | +3% (+19 ms) (+2% … +4%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 69 → 71 (see the table above) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | TTFB | −8% (±0 ms) (−17% … +1%) | 41.0% |
| ✅ | filter | Main-thread CPU | +2% (+10 ms) (+1% … +3%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 134 → 138 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +4% (+8 ms) (+2% … +6%) | 10.0% |
| ✅ | memo | TTFB | +9% (±0 ms) (−7% … +26%) | 32.3% |
| ✅ | memo | Main-thread CPU | +1% (+3 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +6% (+2 ms) (+2% … +9%) | 10.0% |
| ✅ | memo | Requests in all | 107 → 111 (see the table above) | any change in every run |
| ✅ | home | Memory growth | +0.6 MB/loop (−0.7 … +1.1); base +6.5 MB/loop, PR +6.3 MB/loop | 1.4 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open home: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- home · scroll to page 2: base `diagnostics/home-base-126.step-2.png`, PR `diagnostics/home-pr-127.step-2.png`
- home · scroll to page 3: base `diagnostics/home-base-126.step-3.png`, PR `diagnostics/home-pr-127.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `da7c1990edb5419e6a7c29c87fa02a72ba033522` at merge base `da7c199`; PR: `c3ee01b2990c4234f439e2ebc7d9e572dd1e1844` at `c3ee01b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
