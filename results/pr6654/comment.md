<!-- pairrun -->
## pairrun · ✅ 21 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−12 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (+2 ms) (±0% … +2%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−8% … +5%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−5% … +1%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−5 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | −6% (±0 ms) (−17% … +7%) | 26.1% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−9% … +3%) | 10.7% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.8 MB/loop (+0.4 … +1.3); base +5.6 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2f7e77980d3b299964aaddb6a99b77901aa2dab5` at merge base `2f7e779`; PR: `bd729789f6347e730f58d3521009be4ff9d53fdc` at `bd72978`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 34 s · raw samples: `result.json in the pairrun-results artifact`
</details>
