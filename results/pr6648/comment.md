<!-- pairrun -->
## pairrun · ⚠️ 89 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 38× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-BOGfFQ_e.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-BOGfFQ_e.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/InstanceContext-BkmFmwsB.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/InstanceContext-BkmFmwsB.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-ctosxcIh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-ctosxcIh.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-CxLJdGQs.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-CxLJdGQs.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/attachment-Cpw-7_AN.js` | New request |

…and 180 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.005) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−7% … +4%) | 10.2% |
| ✅ | home | Main-thread CPU | −2% (−13 ms) (−4% … +1%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (±0% … +9%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−5% … +13%) | 22.3% |
| ✅ | filter | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | +4% (±0 ms) (−3% … +22%) | 23.4% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.4 MB/loop (−0.6 … +1.5); base +6.4 MB/loop, PR +6.8 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `00557d417501b8b7ea4157231993089eddbc9b25` at merge base `00557d4`; PR: `e6cfee5d9ca6f0dc3eca9637ec0e531c2e09e606` at `e6cfee5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
