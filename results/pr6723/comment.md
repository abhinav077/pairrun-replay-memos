<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−14 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−10% … +7%) | 14.1% |
| ✅ | home | Main-thread CPU | −2% (−10 ms) (−3% … −1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−7% … +13%) | 13.5% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−2 ms) (−3% … +2%) | 9.1% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−4% … +4%) | 12.4% |
| ✅ | memo | TTFB | +4% (±0 ms) (−1% … +13%) | 16.9% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 6.1% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−7% … +4%) | 12.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.4 MB/loop (−0.7 … +1.7); base +7.8 MB/loop, PR +7.7 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `798d1f733829330b2acc154f7872ea20334a30b1` at merge base `798d1f7`; PR: `dbde6e7437a9250ed57e134bc986cb78fd13e166` at `dbde6e7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
