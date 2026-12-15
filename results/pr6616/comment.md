<!-- pairrun -->
## pairrun · ⚠️ 101 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-BYqjjwgt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-BYqjjwgt.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-C-pcQUkD.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-C-pcQUkD.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-BvHAHwjj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-BvHAHwjj.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BzOdkr-l.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BzOdkr-l.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/alert-dialog-DKkCdBCr.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/chevron-right-CuElmfwJ.js` | New request |

…and 170 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | home | TTFB | −8% (±0 ms) (−18% … +1%) | 17.3% |
| ✅ | home | Main-thread CPU | −2% (−11 ms) (−3% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | filter | TTFB | +5% (±0 ms) (−5% … +22%) | 25.4% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−2 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | −2% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | memo | TTFB | −2% (±0 ms) (−14% … +9%) | 17.0% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−7% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.4 … +0.6); base +6.8 MB/loop, PR +6.8 MB/loop | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b268438a582c8ec58efbc6cb7007dcb798df327` at merge base `1b26843`; PR: `05b9d1fd8d7fe74c87588a9d8eeb81dd37c6cd15` at `05b9d1f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
