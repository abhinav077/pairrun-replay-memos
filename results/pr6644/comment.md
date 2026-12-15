<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | TTFB | 1 ms | 1 ms | +8% (±0 ms) (−6% … +33%) | Inconclusive |
| ❔ | memo | Server CPU | 32 ms | 34 ms | +3% (+1 ms) (±0% … +12%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −3% (−2 ms) (−6% … +1%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −5% (±0 ms) (−14% … +5%) | 17.3% |
| ✅ | filter | Main-thread CPU | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−10% … +13%) | 17.9% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.5 … +0.4); base +7.3 MB/loop, PR +6.4 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7d4a0630bda483a13b6923f9783c278274e2787d` at merge base `7d4a063`; PR: `efc848703167dc8b74ef76fcd07385268af4b369` at `efc8487`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
