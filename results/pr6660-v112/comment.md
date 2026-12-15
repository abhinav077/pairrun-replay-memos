<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | filter | TTFB | 1 ms | 2 ms | +13% (±0 ms) (+1% … +28%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−5% … +15%) | 17.0% |
| ✅ | home | Main-thread CPU | −1% (−8 ms) (−4% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +2% (+9 ms) (±0% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−7 ms) (−5% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | −3% (−8 ms) (−6% … −1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−11% … +4%) | 11.6% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−3% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−2.3 … +1.5); base +7.2 MB/loop, PR +7.6 MB/loop | 2.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `013e9e042162740631a3b5d4367a064edc655df6` at merge base `013e9e0`; PR: `c37777fce2d36a455b86e986c6797bf13000ff35` at `c37777f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
