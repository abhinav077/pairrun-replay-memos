<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−9% … +4%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | +3% (+2 ms) (−1% … +5%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.071 |
| ✅ | filter | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | +6% (±0 ms) (±0% … +12%) | 25.2% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−11% … +3%) | 11.5% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.1 … +0.4); base +7.3 MB/loop, PR +6.9 MB/loop | 1.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5b7c22b8d42d939bb00648e72535564ef766f7cb` at merge base `5b7c22b`; PR: `c963cd06a3bcbf71eae38420d912840032e361df` at `c963cd0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
