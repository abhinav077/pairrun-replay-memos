<!-- pairrun -->
## pairrun · ⚠️ 42 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-CgwImKbg.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-CgwImKbg.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-tWT_MBgg.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-tWT_MBgg.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/UserAvatar-CdetdTyj.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/attachment-XnMTgdaa.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/attachment-XnMTgdaa.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/en-CuCwMAXI.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/en-CuCwMAXI.js` | Not compressed |

…and 59 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−8% … +14%) | 14.7% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−11% … +8%) | 14.1% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.7 … +0.5); base +6.4 MB/loop, PR +6.5 MB/loop | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7528b2a44fca358740e41e2d5b178bec40fa3998` at merge base `7528b2a`; PR: `a0ee7403fea950e02a2d16bfa748bcdcda29912e` at `a0ee740`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
