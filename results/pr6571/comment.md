<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ LCP in "home" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "memo" fell with run order on PR only (τ −0.71), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "memo" fell with run order on both sides (τ −0.58 base, −0.72 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+25 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | −0.010 (−0.020 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+10 ms) (±0% … +4%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−6% … +13%) | 24.8% |
| ✅ | home | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | +3% (+3 ms) (+1% … +8%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +9% (±0 ms) (±0% … +21%) | 26.1% |
| ✅ | filter | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | memo | TTFB | +2% (±0 ms) (−6% … +13%) | 24.0% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.2 … +1.2); base +5.6 MB/loop, PR +6.4 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9aa0bcae0a6ecb1d9363cd89fa08f91ddcb9b26c` at merge base `9aa0bca`; PR: `4aa445c04ba4495eac721e7f652b360815ed4465` at `4aa445c`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
