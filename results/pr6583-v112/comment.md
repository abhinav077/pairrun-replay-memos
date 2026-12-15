<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | TTFB | 1 ms | 1 ms | +4% (±0 ms) (−4% … +11%) | Inconclusive |
| ❔ | filter | LCP | 432 ms | 430 ms | +2% (+7 ms) (−1% … +5%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−16 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | −2% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +3% (+8 ms) (−1% … +8%) | 10.0% |
| ✅ | filter | TTFB | +6% (±0 ms) (−4% … +21%) | 29.0% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (−1% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +2% (+6 ms) (−1% … +4%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | memo | TTFB | +4% (±0 ms) (−4% … +12%) | 13.6% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.9 MB/loop (−2.3 … +0.4); base +7.7 MB/loop, PR +7.2 MB/loop | 1.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6c1be091f85eab47f090d7b1a7b2351fd06b52ed` at merge base `6c1be09`; PR: `24ff3e615d12aa8dca792c1fefeb594797095c34` at `24ff3e6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
