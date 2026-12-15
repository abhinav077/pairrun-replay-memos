<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | Server CPU | 38 ms | 40 ms | +6% (+2 ms) (+1% … +10%) | Inconclusive |

ℹ️ LCP in "memo" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | +2% (±0 ms) (−6% … +13%) | 17.8% |
| ✅ | home | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −3% (−3 ms) (−7% … ±0%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−8% … +8%) | 13.5% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | TTFB | +7% (±0 ms) (−14% … +22%) | 52.2% |
| ✅ | memo | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.4 MB/loop (−0.6 … +1.3); base +6.4 MB/loop, PR +6.8 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8cc965f9358666eae4ed9a5f16ca82ec625badf8` at merge base `8cc965f`; PR: `8985bc0d2c33e39b6040f2ecf3fd4f29515fe7ec` at `8985bc0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
