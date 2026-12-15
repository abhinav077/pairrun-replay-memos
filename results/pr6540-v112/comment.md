<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-ByslrAwz.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-ByslrAwz.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoViewContext-ByslrAwz.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/MemoViewContext-ByslrAwz.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/MemoViewContext-ByslrAwz.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/MemoViewContext-ByslrAwz.js` | New request |
| ⚠️ | memo · open a memo | Compression | not requested | not compressed | `GET /assets/MemoViewContext-ByslrAwz.js` | Not compressed |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/MemoViewContext-ByslrAwz.js` | New request |
| ❔ | filter | TTFB | 1 ms | 1 ms | +4% (±0 ms) (−4% … +13%) | Inconclusive |
| ℹ️ | home · open home | Requests | 61× | 60× | `GET /assets/:hash.js` | Fewer requests |

…and 4 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.005) | 0.020 |
| ✅ | home | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−8% … +8%) | 11.8% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | home | Requests in all | 80, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (±0% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 156, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 129, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−1.2 … +0.2); base +7.2 MB/loop, PR +6.4 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `27f1bddc7a55553c563fe7a9e011106fca8e3537` at merge base `27f1bdd`; PR: `cbc9cf5e8f8ad4d763cd95456058edce1936a9cf` at `cbc9cf5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
