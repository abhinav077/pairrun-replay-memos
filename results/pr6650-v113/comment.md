<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ FCP in "home" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "filter" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on PR only (τ −0.56), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "memo" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−15% … +9%) | 25.4% |
| ✅ | home | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−4% … +5%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | filter | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | +3% (±0 ms) (−9% … +15%) | 29.7% |
| ✅ | memo | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (+1 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.8 MB/loop (−1.3 … ±0.0); base +6.8 MB/loop, PR +6.4 MB/loop | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `28151e9daecb667e5e97c06b74dee118200de3c4` at merge base `28151e9`; PR: `b97aae506a7edbce8459ac21dbdbfe810681a848` at `b97aae5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 41 s · raw samples: `result.json in the pairrun-results artifact`
</details>
