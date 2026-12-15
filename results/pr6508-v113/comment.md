<!-- pairrun -->
## pairrun · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ℹ️ | home · open home | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · search a word | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open a memo | Requests | 40× | 39× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | memo · open another memo | Requests | 37× | 36× | `GET /assets/:hash.js` | Fewer requests |

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−10 ms) (−3% … −1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −4% (−12 ms) (−5% … −3%) | 10.0% |
| ✅ | home | TTFB | −7% (±0 ms) (−16% … ±0%) | 28.6% |
| ✅ | home | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−5% … +3%) | 10.0% |
| ✅ | home | Requests in all | 64 → 63 (see the table above) | any change in every run |
| ✅ | filter | LCP | −4% (−16 ms) (−6% … −2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.043 |
| ✅ | filter | FCP | −4% (−12 ms) (−7% … −3%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−24% … +8%) | 33.9% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 124 → 122 (see the table above) | any change in every run |
| ✅ | memo | LCP | −2% (−7 ms) (−4% … −1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −3% (−8 ms) (−5% … −1%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +8%) | 12.1% |
| ✅ | memo | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 103 → 101 (see the table above) | any change in every run |
| ❔ | home | Memory growth | +0.5 MB/loop (±0.0 … +0.8); base +6.1 MB/loop, PR +6.5 MB/loop, unclear (warns only, so it never blocks) | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3e2cba1424e252cc9582e71172e5dffc0f67b305` at merge base `3e2cba1`; PR: `935c7a841e9169ac704c0c78396a8e6048f290e6` at `935c7a8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
