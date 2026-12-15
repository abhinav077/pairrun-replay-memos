<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | +1% (±0 ms) (−18% … +15%) | 31.4% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−16% … +19%) | 29.0% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−1 ms) (−6% … ±0%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−4% … ±0%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−20% … +4%) | 18.5% |
| ✅ | memo | Main-thread CPU | +1% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.4 MB/loop (−0.9 … +1.3); base +7.3 MB/loop, PR +7.8 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ba699b6b92075630f18480ccb4c62e1f42c3584e` at merge base `ba699b6`; PR: `978b3f039be46e8c4417825ab814fc4a99c24dad` at `978b3f0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 13 s · raw samples: `result.json in the pairrun-results artifact`
</details>
