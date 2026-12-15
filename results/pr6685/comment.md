<!-- pairrun -->
## pairrun · ⚠️ 77 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 38× | 39× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-By_Ezrku.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-By_Ezrku.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CompositeRoot-wpfFyxVa.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CompositeRoot-wpfFyxVa.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/OfflineUnavailable-DWClcvSc.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BydnULex.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BydnULex.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Placeholder-sxKYjKle.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Placeholder-sxKYjKle.js` | Not compressed |

…and 128 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+24 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (+2 ms) (±0% … +2%) | 10.0% |
| ✅ | home | TTFB | −2% (±0 ms) (−10% … +7%) | 15.9% |
| ✅ | home | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−2% … ±0%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−9% … +8%) | 26.9% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+3 ms) (−3% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−11% … +3%) | 10.0% |
| ✅ | memo | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e53814b825687952b0b41c047bf50d6f571f50c8` at merge base `e53814b`; PR: `27132f8cfa18d41e50dad51c7e689c93fba44278` at `27132f8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 13 s · raw samples: `result.json in the pairrun-results artifact`
</details>
