<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-i_wbyicx.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/MemoViewContext-i_wbyicx.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ⚠️ | memo · open a memo | Compression | not requested | not compressed | `GET /assets/MemoViewContext-i_wbyicx.js` | Not compressed |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/createLucideIcon-Uvvtnlbo.js` | Removed request |

…and 3 more in the raw results.

ℹ️ LCP in "home" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "filter" fell with run order on PR only (τ −0.58), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "memo" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "memo" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "memo" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+10 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | home | TTFB | +2% (±0 ms) (−8% … +17%) | 19.2% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−12% … +6%) | 16.1% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | +10% (±0 ms) (−3% … +24%) | 34.3% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−10% … +7%) | 13.3% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.2 … +1.6); base +6.2 MB/loop, PR +5.8 MB/loop | 2.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b0face2629f2f0f2608b55d8136e3f1ccbd4050` at merge base `1b0face`; PR: `ca97b99def177a038ce92eb74881e12c88196e9c` at `ca97b99`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
