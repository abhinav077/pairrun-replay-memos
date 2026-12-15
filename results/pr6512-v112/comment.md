<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | TTFB | 2 ms | 2 ms | +10% (±0 ms) (±0% … +27%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−8% … +3%) | 10.9% |
| ✅ | home | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−6% … +10%) | 10.8% |
| ✅ | filter | Main-thread CPU | −1% (−10 ms) (−3% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (−1 ms) (−6% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 101, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−1.0 … +1.2); base +5.8 MB/loop, PR +6.1 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fc48b5dade83f726e89cb5f6ed5331d48c1ca27b` at merge base `fc48b5d`; PR: `adf8486d4feb080473a8a9a239ffbefd6508a2be` at `adf8486`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
