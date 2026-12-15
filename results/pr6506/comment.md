<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-HBJGOAbF.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-HBJGOAbF.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-CZfQCJJe.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-CZfQCJJe.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/attachment-DYayZmzL.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/attachment-DYayZmzL.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/index-DtMyGaHu.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/index-DtMyGaHu.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoViewContext-HBJGOAbF.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/MemoViewContext-HBJGOAbF.js` | Not compressed |

…and 37 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−8% … +20%) | 34.2% |
| ✅ | home | Main-thread CPU | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (±0% … +4%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−7% … +10%) | 14.7% |
| ✅ | filter | Main-thread CPU | +1% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | memo | TTFB | −8% (±0 ms) (−36% … +8%) | 43.8% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −5% (−2 ms) (−9% … −2%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−1.0 … +1.0); base +5.4 MB/loop, PR +6.1 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `68e5b331b1a0d0502883c00c47baf8e179bdf882` at merge base `68e5b33`; PR: `398f1eadb1a56a42ecde592ac333e3a962a62e66` at `398f1ea`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
