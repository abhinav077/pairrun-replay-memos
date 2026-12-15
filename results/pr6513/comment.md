<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | filter | TTFB | 1 ms | 1 ms | +15% (±0 ms) (+2% … +29%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | home | TTFB | +2% (±0 ms) (−8% … +11%) | 14.3% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 69, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 134, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (±0% … +6%) | 10.0% |
| ✅ | memo | TTFB | −1% (±0 ms) (−14% … +18%) | 23.3% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 107, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.5 … +0.9); base +6.5 MB/loop, PR +6.5 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b12195bab9c142d18881eacdfbd4a5b5b252584` at merge base `1b12195`; PR: `c24432c4e84eed821e8a0fe54060b4e7b2d45c01` at `c24432c`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
