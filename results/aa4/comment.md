<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | memo | TTFB | 1 ms | 1 ms | +8% (±0 ms) (−4% … +20%) | Inconclusive |

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ FCP in "home" fell with run order on base only (τ −0.62), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−8% … +9%) | 11.8% |
| ✅ | home | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−12% … +8%) | 31.7% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−2% … +3%) | 5.0% |
| ✅ | filter | Server CPU | +1% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−6 ms) (−5% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | memo | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −2.3 MB/loop (−2.8 … −0.9); base +8.6 MB/loop, PR +7.2 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6021b436a962acbe676c01b97f758e77905004c2` at merge base `6021b43`; PR: `6021b436a962acbe676c01b97f758e77905004c2` at `6021b43`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
