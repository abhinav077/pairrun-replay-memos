<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−3 ms) (−3% … ±0%) | 10.0% |
| ✅ | home | TTFB | +8% (±0 ms) (±0% … +19%) | 24.3% |
| ✅ | home | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (±0% … +7%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−12% … ±0%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −3% (−2 ms) (−6% … ±0%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−13% … +8%) | 15.9% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−1% … +9%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.2 … +1.3); base +7.3 MB/loop, PR +7.8 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eb56e945e203a9a4cf0d86e858fe539fdfd87079` at merge base `eb56e94`; PR: `4619e57a303fe2e89a6eb00061b2f49dd4d0d77c` at `4619e57`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
