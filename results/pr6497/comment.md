<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | +11% (±0 ms) (−1% … +20%) | 28.4% |
| ✅ | home | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −6% (±0 ms) (−10% … +1%) | 21.1% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+3 ms) (±0% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−13% … +7%) | 33.0% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.5 … +0.7); base +5.4 MB/loop, PR +6.1 MB/loop | 0.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `75ee2f11a96e2bd6f4fef87ba0dc2a7ae9dafdcc` at merge base `75ee2f1`; PR: `ec6bbce5c36588302a1c22d57872becefcc1891a` at `ec6bbce`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
