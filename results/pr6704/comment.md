<!-- pairrun -->
## pairrun · ✅ 21 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +6%) | 11.8% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (+2 ms) (±0% … +2%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−7% … +11%) | 12.5% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | TTFB | −6% (±0 ms) (−15% … +1%) | 14.6% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (±0% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.2 … +0.9); base +6.5 MB/loop, PR +6.5 MB/loop, unclear (warns only, so it never blocks) | 0.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8fc7dfb6b7c3c80314b227d513a9f8ae6c9c571d` at merge base `8fc7dfb`; PR: `64e7817c9f7ed5b47892da5fd0ce7ee23e555433` at `64e7817`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
