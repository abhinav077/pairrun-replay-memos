<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | TTFB | 1 ms | 2 ms | +7% (±0 ms) (−5% … +21%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+11 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | −0.005 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−4 ms) (−2% … ±0%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−13% … +10%) | 33.9% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−19% … +6%) | 31.1% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −1% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.8 MB/loop (−0.2 … +1.9); base +6.4 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ac86d0ac04a5c5ce3374c64fb33fce03610e4dfe` at merge base `ac86d0a`; PR: `48d7fbdc03f8c144ff7d6e2e37ca6e954cc6cdd7` at `48d7fbd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
