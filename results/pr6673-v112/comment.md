<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | TTFB | 1 ms | 1 ms | +10% (±0 ms) (+1% … +21%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−14% … +9%) | 17.8% |
| ✅ | home | Main-thread CPU | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−10% … +22%) | 25.4% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | memo | Main-thread CPU | +1% (+3 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−1.0 … +1.7); base +6.4 MB/loop, PR +6.4 MB/loop | 1.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b68e4b16fbf49cd21e33457ea0797f9cbb4be203` at merge base `b68e4b1`; PR: `8cd3979e7c76f4f1779b1ba262db8144e6821b70` at `8cd3979`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
