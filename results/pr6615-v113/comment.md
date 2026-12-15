<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−10% … ±0%) | 10.3% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +3% (±0 ms) (−7% … +20%) | 46.5% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | TTFB | −2% (±0 ms) (−13% … +7%) | 39.4% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.6 MB/loop (−1.5 … +1.0); base +6.4 MB/loop, PR +5.6 MB/loop | 2.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c5071cf8fc52d55e9dbdb73fe2db5dff7c865de6` at merge base `c5071cf`; PR: `d17597890f083ed0f24d151ab159ac10601660c5` at `d175978`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
