<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+10 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | +1% (±0 ms) (−6% … +8%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | +2% (+2 ms) (−1% … +7%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (±0% … +2%) | 10.0% |
| ✅ | filter | TTFB | +7% (±0 ms) (−6% … +16%) | 16.5% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +11%) | 23.2% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.0 … +0.6); base +6.2 MB/loop, PR +5.4 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fe0458f6b2a0e483e1bec088211185248c32c6c0` at merge base `fe0458f`; PR: `df080a1416ced025ba3bafd19d1304fc114089e8` at `df080a1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
