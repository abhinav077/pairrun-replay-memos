<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−3% … +3%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−20% … +15%) | 35.6% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−19% … +8%) | 22.0% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−15% … +4%) | 27.0% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.6 … +0.8); base +6.4 MB/loop, PR +6.4 MB/loop | 1.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fc83060e6ffb1c8b4e421e39f9c2409961a1e775` at merge base `fc83060`; PR: `63f78080ea1796eba468926ee7c736d525d6d0ad` at `63f7808`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 2 s · raw samples: `result.json in the pairrun-results artifact`
</details>
