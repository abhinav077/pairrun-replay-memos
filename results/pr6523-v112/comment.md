<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home | Memory growth | +6.2 MB/loop | +8.2 MB/loop | +1.6 MB/loop (+0.8 … +2.2) | Memory growth (warns only) |

ℹ️ FCP in "home" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "filter" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−20 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −2% (−6 ms) (−6% … +1%) | 10.0% |
| ✅ | home | TTFB | +7% (±0 ms) (−4% … +30%) | 38.5% |
| ✅ | home | Main-thread CPU | −2% (−9 ms) (−4% … +1%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−2% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +3% (+8 ms) (±0% … +6%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−12% … +12%) | 18.2% |
| ✅ | filter | Main-thread CPU | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | Server CPU | +1% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−10% … +4%) | 14.3% |
| ✅ | memo | Main-thread CPU | −2% (−7 ms) (−5% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −3% (−1 ms) (−7% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0b152c4ba52e8eab4ebf6eea1331e79c47d6a720` at merge base `0b152c4`; PR: `9ae0fac72bd628a59e2974ffa123f0c41ac9b7b8` at `9ae0fac`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
