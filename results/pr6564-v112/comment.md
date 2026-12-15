<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ LCP in "home" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | +2% (+8 ms) (±0% … +3%) | 10.0% |
| ✅ | home | TTFB | +5% (±0 ms) (−4% … +15%) | 21.1% |
| ✅ | home | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | home | Requests in all | 80, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | +3% (±0 ms) (−9% … +15%) | 38.1% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 156, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | TTFB | −6% (±0 ms) (−17% … ±0%) | 22.5% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 129, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−1.4 … +0.8); base +6.8 MB/loop, PR +6.4 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `764a9d6bfd410fae2653aa56208e5165f0269a77` at merge base `764a9d6`; PR: `0f99eb5258d477a7303cb78398146a5953e4aca2` at `0f99eb5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
