<!-- pairrun -->
## pairrun · ✅ 21 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−6% … +10%) | 20.4% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−10% … +10%) | 18.7% |
| ✅ | filter | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | +3% (±0 ms) (−14% … +16%) | 38.5% |
| ✅ | memo | Main-thread CPU | −1% (−7 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.2 … +1.0); base +6.3 MB/loop, PR +6.3 MB/loop, unclear (warns only, so it never blocks) | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `24d5f4f249b2c92dbfe01a4c13e29e0771beffed` at merge base `24d5f4f`; PR: `a5a681f765f5f5b6fb93f70f8597cd48eb2dc113` at `a5a681f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
