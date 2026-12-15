<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 50× | 51× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 50× | 51× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 50× | 51× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 41× | 42× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 38× | 39× | `GET /assets/:hash.js` | More requests |
| ❔ | memo | TTFB | 1 ms | 1 ms | +7% (±0 ms) (−4% … +18%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/useFocus-38_mmcsz.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/useFocus-38_mmcsz.js` | Removed request |
| ℹ️ | filter · search a word | Requests | 1× | 0× | `GET /assets/useFocus-38_mmcsz.js` | Removed request |
| ℹ️ | memo · open a memo | Requests | 1× | 0× | `GET /assets/useFocus-38_mmcsz.js` | Removed request |

…and 1 more in the raw results.

ℹ️ TTFB in "filter" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | +5% (±0 ms) (−4% … +13%) | 14.6% |
| ✅ | home | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Requests in all | 69, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−13% … +10%) | 19.6% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 134, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | memo | Main-thread CPU | −1% (−5 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 107, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.5 … +0.4); base +6.5 MB/loop, PR +6.5 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `50995c0aae43e61c04ca48fa1d8ae4587dffaa9f` at merge base `50995c0`; PR: `12b22cc0038e3789d38a26d3105885d8e36f8129` at `12b22cc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
