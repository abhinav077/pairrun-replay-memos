<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | TTFB | 2 ms | 2 ms | +7% (±0 ms) (+1% … +14%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−9% … +7%) | 10.2% |
| ✅ | home | Main-thread CPU | −2% (−14 ms) (−3% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −2% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−7% … +10%) | 23.0% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−2 ms) (−6% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.1 … +0.7); base +6.1 MB/loop, PR +5.4 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7528b2a44fca358740e41e2d5b178bec40fa3998` at merge base `7528b2a`; PR: `a0ee7403fea950e02a2d16bfa748bcdcda29912e` at `a0ee740`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
