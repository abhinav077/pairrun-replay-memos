<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/UserAvatar-CdetdTyj.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/UserAvatar-CdetdTyj.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ⚠️ | memo · open a memo | Compression | not requested | not compressed | `GET /assets/UserAvatar-CdetdTyj.js` | Not compressed |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/UserAvatar-CdetdTyj.js` | New request |
| ❔ | filter | TTFB | 1 ms | 1 ms | +4% (±0 ms) (−4% … +17%) | Inconclusive |
| ℹ️ | home · open home | Requests | 44× | 43× | `GET /assets/:hash.js` | Fewer requests |

…and 4 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | +5% (±0 ms) (−22% … +25%) | 37.1% |
| ✅ | home | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +4% (+7 ms) (+1% … +6%) | 10.0% |
| ✅ | memo | TTFB | +7% (±0 ms) (−11% … +25%) | 35.7% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.9 … +0.9); base +6.1 MB/loop, PR +6.1 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7528b2a44fca358740e41e2d5b178bec40fa3998` at merge base `7528b2a`; PR: `a0ee7403fea950e02a2d16bfa748bcdcda29912e` at `a0ee740`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
