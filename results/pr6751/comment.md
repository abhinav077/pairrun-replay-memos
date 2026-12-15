<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-hykw-FXg.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-hykw-FXg.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-DJQznlmJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-DJQznlmJ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-DFeHaBvo.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-DFeHaBvo.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BEDaDXYU.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BEDaDXYU.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-hykw-FXg.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-hykw-FXg.js` | Not compressed |

…and 30 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+20 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−9% … +7%) | 12.3% |
| ✅ | home | Main-thread CPU | +2% (+20 ms) (−1% … +4%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−3% … +5%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +3% (+16 ms) (+1% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.001 … +0.019) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−4% … +12%) | 21.0% |
| ✅ | filter | Main-thread CPU | −1% (−16 ms) (−3% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −3% (−3 ms) (−5% … ±0%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | memo | TTFB | −10% (±0 ms) (−15% … −2%) | 11.3% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.5 MB/loop (−0.7 … +1.4); base +6.7 MB/loop, PR +7.2 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1474f471a75c6567b90ea1a682783af1221024e1` at merge base `1474f47`; PR: `535a2175e1e0363503748de0fce24aed81f35501` at `535a217`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 26 s · raw samples: `result.json in the pairrun-results artifact`
</details>
