<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ FCP in "home" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "memo" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−18 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−8% … +14%) | 25.0% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−3% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+3 ms) (−4% … +4%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (±0% … +15%) | 24.7% |
| ✅ | filter | Main-thread CPU | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (±0% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−6 ms) (−4% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +7%) | 28.9% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−8% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.6 MB/loop (−2.3 … +0.4); base +7.8 MB/loop, PR +7.3 MB/loop | 2.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e53814b825687952b0b41c047bf50d6f571f50c8` at merge base `e53814b`; PR: `27132f8cfa18d41e50dad51c7e689c93fba44278` at `27132f8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
