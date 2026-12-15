<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.005 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−11% … +6%) | 13.4% |
| ✅ | home | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.071 |
| ✅ | filter | FCP | −2% (−8 ms) (−4% … −1%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−4% … +13%) | 21.6% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (±0% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−8 ms) (−4% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | −2% (−6 ms) (−5% … −1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−11% … +4%) | 10.4% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.4 … +0.4); base +7.3 MB/loop, PR +6.8 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5109ce434d9ac421e651088f442663900fb765e6` at merge base `5109ce4`; PR: `e288db4290e26b2a4d3a5e2a1533159000449cf9` at `e288db4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
