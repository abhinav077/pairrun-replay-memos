<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | TTFB | 1 ms | 1 ms | +9% (±0 ms) (−8% … +25%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−11% … +10%) | 18.5% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | memo | TTFB | +9% (±0 ms) (−2% … +21%) | 21.6% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +4% (+1 ms) (+1% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 101, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.5 MB/loop (±0.0 … +1.2); base +6.5 MB/loop, PR +6.5 MB/loop, unclear (warns only, so it never blocks) | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b63d51b75ca4f38b8563a1e473af42136ce566c5` at merge base `b63d51b`; PR: `fa3e199fcdf15fcb2358da6f00fd75664ed4434a` at `fa3e199`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
