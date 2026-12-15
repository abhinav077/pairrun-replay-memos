<!-- pairrun -->
## pairrun · ⚠️ 28 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-CMNpoqCO.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-CMNpoqCO.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BWcosCFC.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BWcosCFC.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-_JR_rwpZ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-_JR_rwpZ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useFocus-DjKEknJh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useFocus-DjKEknJh.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/EditSession-CMNpoqCO.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/EditSession-CMNpoqCO.js` | Not compressed |

…and 39 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Requests in all | 69, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−12% … +4%) | 16.6% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 134, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +8%) | 13.1% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 107, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.7 MB/loop (−0.9 … +1.7); base +5.1 MB/loop, PR +6.5 MB/loop | 1.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `50995c0aae43e61c04ca48fa1d8ae4587dffaa9f` at merge base `50995c0`; PR: `12b22cc0038e3789d38a26d3105885d8e36f8129` at `12b22cc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
