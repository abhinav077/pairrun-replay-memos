<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−11% … +14%) | 18.0% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Requests in all | 69, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | TTFB | −15% (±0 ms) (−26% … −5%) | 23.8% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 134, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | −5% (±0 ms) (−13% … +8%) | 16.4% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 107, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.0 … +0.3); base +6.5 MB/loop, PR +6.1 MB/loop | 1.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7d5fa768e3d69b388cf40ae64ceff18fc9685723` at merge base `7d5fa76`; PR: `52286a62b3bf137456f7fd8eee3c8586eef1693d` at `52286a6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
