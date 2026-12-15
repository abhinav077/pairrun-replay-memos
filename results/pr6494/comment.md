<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 28× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-axAldlks.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-axAldlks.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/index-eaiFckMM.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/index-eaiFckMM.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 28× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/NewMemoContext-axAldlks.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/NewMemoContext-axAldlks.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/index-eaiFckMM.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/index-eaiFckMM.js` | Not compressed |

…and 34 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +2% (+8 ms) (+1% … +4%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−12% … +10%) | 17.8% |
| ✅ | home | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | −3% (−2 ms) (−6% … ±0%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−20% … +5%) | 29.6% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−12% … +7%) | 19.5% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.9 … +1.0); base +6.4 MB/loop, PR +6.4 MB/loop | 1.4 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e4a9b27238f0ae087afc984a7b027a004c21281f` at merge base `e4a9b27`; PR: `50b9c612dae02e71b3de047689fb2529b736d835` at `50b9c61`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
