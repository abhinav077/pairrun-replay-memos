<!-- pairrun -->
## pairrun · ⚠️ 113 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DBdgINQF.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DBdgINQF.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-CVnpFkvW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-CVnpFkvW.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/FieldItemContext-LWYtDpAf.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/FloatingPortalLite-CitfCHaN.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-DhLgYagQ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-DhLgYagQ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BxCFtZ-b.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BxCFtZ-b.js` | Not compressed |

…and 153 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−8% … +13%) | 14.5% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−11% … +4%) | 14.9% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−1.2 … +1.0); base +6.6 MB/loop, PR +7.0 MB/loop | 2.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fc62c06224fc0208d0791e965fcc388a457fe223` at merge base `fc62c06`; PR: `efbec2b50d043964a4d7a7c80072a8d4bb9bd8d3` at `efbec2b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
