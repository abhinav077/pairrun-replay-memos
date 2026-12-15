<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ LCP in "home" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.005) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−7% … +10%) | 18.6% |
| ✅ | home | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−5% … +1%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +5% (±0 ms) (−8% … +16%) | 19.8% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | +3% (+2 ms) (±0% … +7%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−10% … +16%) | 20.5% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−1.7 … +1.7); base +5.2 MB/loop, PR +6.4 MB/loop | 2.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `830a8feb835049c272c31d85b48e8811369707db` at merge base `830a8fe`; PR: `766780917a7ae2f9abda3d958c094c626521d21b` at `7667809`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
