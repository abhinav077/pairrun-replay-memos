<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | LCP | 272 ms | 274 ms | +3% (+8 ms) (−1% … +7%) | Inconclusive |
| ❔ | memo | FCP | 206 ms | 210 ms | +2% (+5 ms) (−3% … +10%) | Inconclusive |
| ❔ | memo | TTFB | 1 ms | 1 ms | +4% (±0 ms) (−4% … +12%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−5% … +4%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−4% … +13%) | 31.0% |
| ✅ | home | Main-thread CPU | −2% (−10 ms) (−5% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−4% … +9%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | Main-thread CPU | +2% (+8 ms) (−1% … +4%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.8 MB/loop (−0.2 … +1.5); base +6.8 MB/loop, PR +7.7 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f4e5119bc94481f17e39f8c683c315f43c18baa3` at merge base `f4e5119`; PR: `84ddd1df84c57aa3590435870c0c3067453fd64b` at `84ddd1d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
