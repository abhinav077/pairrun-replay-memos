<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 376 ms | 2,444 ms | +547% (+2,057 ms) (+521% … +561%) | Regression |
| ⚠️ | home · open home | Requests | 52× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 52× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 52× | 54× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 43× | 45× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 40× | 42× | `GET /assets/:hash.js` | More requests |
| ❔ | home | Main-thread CPU | 583 ms | 603 ms | +3% (+15 ms) (+1% … +5%) | Inconclusive |

🖼️ **home:** LCP element `div.w-full.flex > div.relative.w-full > div.memo-content-root.mbe-root > p.mbe-block.mbe-paragraph` (the same on base)

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−11% … +4%) | 10.2% |
| ✅ | home | Server CPU | +2% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | home | Requests in all | 69 → 71 (see the table above) | any change in every run |
| ✅ | filter | LCP | +1% (+2 ms) (−2% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−8% … +9%) | 13.4% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 134 → 138 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−2% … +4%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +6%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−8% … +8%) | 11.3% |
| ✅ | memo | Main-thread CPU | −1% (−2 ms) (−3% … +3%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 107 → 111 (see the table above) | any change in every run |
| ❔ | home | Memory growth | +0.9 MB/loop (−0.5 … +2.1); base +6.5 MB/loop, PR +7.4 MB/loop, unclear (warns only, so it never blocks) | 1.7 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open home: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- home · scroll to page 2: base `diagnostics/home-base-126.step-2.png`, PR `diagnostics/home-pr-127.step-2.png`
- home · scroll to page 3: base `diagnostics/home-base-126.step-3.png`, PR `diagnostics/home-pr-127.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `da7c1990edb5419e6a7c29c87fa02a72ba033522` at merge base `da7c199`; PR: `c3ee01b2990c4234f439e2ebc7d9e572dd1e1844` at `c3ee01b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 26 s · raw samples: `result.json in the pairrun-results artifact`
</details>
