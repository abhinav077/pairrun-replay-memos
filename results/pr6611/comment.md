<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 49× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/deriveDefaultCreateTime-CRyay-sb.js` | New request |
| ⚠️ | filter · filter by tag | Requests | 49× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/deriveDefaultCreateTime-CRyay-sb.js` | New request |
| ⚠️ | filter · search a word | Requests | 49× | 52× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/deriveDefaultCreateTime-CRyay-sb.js` | New request |
| ⚠️ | memo · open a memo | Requests | 42× | 45× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 40× | 43× | `GET /assets/:hash.js` | More requests |
| ❔ | memo | TTFB | 1 ms | 1 ms | ±0% (±0 ms) (−9% … +27%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/Home-DfwycXuT.js` | Removed request |

…and 17 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−14% … +10%) | 16.9% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−11% … +14%) | 19.1% |
| ✅ | filter | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−1.2 … +1.5); base +6.4 MB/loop, PR +5.6 MB/loop | 2.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `139639cbf7048ebaa073130f0701c58c02e198ec` at merge base `139639c`; PR: `398baddfe6734ec499cda307389c01562122fd41` at `398badd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
