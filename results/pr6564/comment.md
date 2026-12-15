<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-BzTDURNl.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-BzTDURNl.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/InstanceContext-aupGQfRy.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/InstanceContext-aupGQfRy.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BJuLAQvQ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BJuLAQvQ.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/EditSession-BzTDURNl.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/EditSession-BzTDURNl.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/InstanceContext-aupGQfRy.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/InstanceContext-aupGQfRy.js` | Not compressed |

…and 23 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−10% … +4%) | 10.6% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | home | Requests in all | 80, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +3% (±0 ms) (−7% … +21%) | 25.0% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 156, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−8% … +10%) | 13.0% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−2% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 129, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.6 MB/loop (−0.4 … +1.9); base +5.6 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `764a9d6bfd410fae2653aa56208e5165f0269a77` at merge base `764a9d6`; PR: `0f99eb5258d477a7303cb78398146a5953e4aca2` at `0f99eb5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
