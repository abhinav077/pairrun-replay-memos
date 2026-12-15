<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−15 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−1% … +9%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (−2% … +4%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−16% … +4%) | 22.0% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−2% … +3%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−4% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −3% (−11 ms) (−7% … −1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −6% (−14 ms) (−9% … −2%) | 10.0% |
| ✅ | memo | TTFB | −8% (±0 ms) (−22% … ±0%) | 23.6% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (±0% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +1.2 MB/loop (−1.3 … +2.7); base +6.1 MB/loop, PR +7.3 MB/loop | 3.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `723bba1d0f00edb10b97438d7327ba7b6998daa8` at merge base `723bba1`; PR: `20d09f93e741543bf65152ebe475c21bb6781742` at `20d09f9`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
