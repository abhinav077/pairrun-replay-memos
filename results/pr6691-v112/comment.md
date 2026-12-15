<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 51× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 51× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 51× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 42× | 43× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 39× | 40× | `GET /assets/:hash.js` | More requests |
| ❔ | home | TTFB | 1 ms | 1 ms | +7% (±0 ms) (−2% … +18%) | Inconclusive |
| ❔ | memo | TTFB | 1 ms | 1 ms | +8% (±0 ms) (−5% … +18%) | Inconclusive |

ℹ️ FCP in "home" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | home | Requests in all | 70 → 71 (see the table above) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−16% … +8%) | 17.9% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+1 ms) (−2% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 136 → 138 (see the table above) | any change in every run |
| ✅ | memo | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 109 → 111 (see the table above) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.6 … +1.0); base +6.5 MB/loop, PR +6.5 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9d7ae0505c39daabcd5bdb8d0a1e09de3505f6ce` at merge base `9d7ae05`; PR: `f812b659a29fe037c15036342a1f094b1b665d5e` at `f812b65`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 24 s · raw samples: `result.json in the pairrun-results artifact`
</details>
