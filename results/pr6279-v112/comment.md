<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | +7% (±0 ms) (±0% … +15%) | 18.4% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.009 … +0.005) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−6% … +12%) | 26.1% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | +4% (±0 ms) (−4% … +12%) | 24.6% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 104, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.7 … +1.2); base +6.4 MB/loop, PR +6.4 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `792218c397c192ffe55c2c8a7c71b00133fcc1bd` at merge base `792218c`; PR: `9466ac7da913264a9bc0c7577bbd56ec4eb8abc9` at `9466ac7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 58 s · raw samples: `result.json in the pairrun-results artifact`
</details>
