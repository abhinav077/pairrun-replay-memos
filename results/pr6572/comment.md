<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−14% … +6%) | 22.4% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | +5% (±0 ms) (−7% … +26%) | 28.8% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | TTFB | +7% (±0 ms) (−8% … +22%) | 26.6% |
| ✅ | memo | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +5% (+2 ms) (+1% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.4 … +0.6); base +6.4 MB/loop, PR +6.0 MB/loop | 0.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `948deac95f77198525afac18db55ff09f7ab051e` at merge base `948deac`; PR: `3dc95ac6dfefddf64246cfcd33800fb0acedeea3` at `3dc95ac`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
