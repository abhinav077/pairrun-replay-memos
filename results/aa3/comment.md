<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | −1% (−4 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +4%) | 10.0% |
| ✅ | home | Main-thread CPU | −3% (−27 ms) (−5% … −1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … +0.019) | 0.020 |
| ✅ | filter | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +7% (±0 ms) (−4% … +19%) | 19.7% |
| ✅ | filter | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | +5% (±0 ms) (−11% … +11%) | 32.7% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +1% (+1 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.7 MB/loop (−1.7 … +0.5); base +7.2 MB/loop, PR +5.8 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6021b436a962acbe676c01b97f758e77905004c2` at merge base `6021b43`; PR: `6021b436a962acbe676c01b97f758e77905004c2` at `6021b43`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
