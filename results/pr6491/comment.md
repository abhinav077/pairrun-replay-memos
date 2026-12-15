<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ LCP in "filter" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | +1% (±0 ms) (−9% … +17%) | 33.7% |
| ✅ | home | Main-thread CPU | −1% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−18% … +6%) | 49.9% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | memo | TTFB | +9% (±0 ms) (−5% … +17%) | 17.0% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −5% (−2 ms) (−9% … −1%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.9 MB/loop (+0.2 … +1.4); base +5.4 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f6b3ff254743bfc149abafa7aec59e4b37796d8a` at merge base `f6b3ff2`; PR: `d3336541cc316c5be2e12dc151829c1d51f99d10` at `d333654`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 42 s · raw samples: `result.json in the pairrun-results artifact`
</details>
