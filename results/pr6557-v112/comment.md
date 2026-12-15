<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ LCP in "home" fell with run order on PR only (τ −0.65), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.62), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−5% … +11%) | 11.7% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−5% … +3%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −2% (−10 ms) (−4% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−5% … +13%) | 13.1% |
| ✅ | filter | Main-thread CPU | −1% (−11 ms) (−3% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−5% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−8 ms) (−5% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −3% (−6 ms) (−5% … ±0%) | 10.0% |
| ✅ | memo | TTFB | +1% (±0 ms) (−7% … +7%) | 11.6% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −3% (−1 ms) (−8% … +2%) | 10.4% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−1.2 … +1.2); base +6.4 MB/loop, PR +6.4 MB/loop | 1.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1f77f90cc2803435f3134334974fc3705874988e` at merge base `1f77f90`; PR: `22cafeee278b6d98cbc69aa5c685504d624fd945` at `22cafee`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
