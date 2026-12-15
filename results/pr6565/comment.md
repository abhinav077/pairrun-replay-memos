<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-DaajR-dJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-DaajR-dJ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-LIDoOoDn.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-LIDoOoDn.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-mINCkMvh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-mINCkMvh.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useSpaceQueries-gRMhAFBV.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useSpaceQueries-gRMhAFBV.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoView-DaajR-dJ.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/MemoView-DaajR-dJ.js` | Not compressed |

…and 35 more in the raw results.

ℹ️ LCP in "memo" fell with run order on base only (τ −0.67), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "memo" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−8% … +4%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | home | Requests in all | 80, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−5% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 156, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−2% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−3% … +5%) | 10.0% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 129, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.2 MB/loop (−0.4 … +1.1); base +6.4 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `20592479fad6d824d1bddc59aa64d80e2404e283` at merge base `2059247`; PR: `50778f0f7eeb357224b5c39ce4a62d9473d56e3b` at `50778f0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
