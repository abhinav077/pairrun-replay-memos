<!-- pairrun -->
## pairrun · ⚠️ 43 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 26× | 29× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-DBbYInpr.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-DBbYInpr.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/UserAvatar-DBysBYeP.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/UserAvatar-DBysBYeP.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/connect-DBNEKakc.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/connect-DBNEKakc.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/dialog-C-dz-wua.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/dialog-C-dz-wua.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useOpenInteractionType-DPYH-zvY.js` | New request |

…and 68 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+8 ms) (±0% … +4%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−10% … +11%) | 14.1% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | memo | TTFB | +3% (±0 ms) (−11% … +13%) | 41.0% |
| ✅ | memo | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (+1 ms) (−3% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−1.2 … +1.2); base +6.1 MB/loop, PR +5.4 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3d7f9f72e32523c7dcc5248d28475d558d24ab7c` at merge base `3d7f9f7`; PR: `46ac7bc8ccad5dae7e9fc4d389a244a67898ffb6` at `46ac7bc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
