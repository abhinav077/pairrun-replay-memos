<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−14 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−6% … +13%) | 23.5% |
| ✅ | home | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−2 ms) (−5% … ±0%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.004 … +0.001) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +3% (±0 ms) (−5% … +14%) | 22.0% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | +1% (±0 ms) (−9% … +10%) | 18.2% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.7 MB/loop (−2.8 … +1.2); base +4.9 MB/loop, PR +5.8 MB/loop | 2.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `78e0487e233b1d40e8beb96a388fa4da6a6e135a` at merge base `78e0487`; PR: `5fd2bfcb90c48c19d7935c11599f6fd5daff254c` at `5fd2bfc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 25 s · raw samples: `result.json in the pairrun-results artifact`
</details>
