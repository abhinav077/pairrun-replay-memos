<!-- pairrun -->
## pairrun · ⚠️ 119 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-CtloXxVc.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-CtloXxVc.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-DVMvBLw-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-DVMvBLw-.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-ClpQDBFl.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-ClpQDBFl.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/InstanceContext-DWbEIHZi.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/InstanceContext-DWbEIHZi.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-DzcKpOEO.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-DzcKpOEO.js` | Not compressed |

…and 199 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (±0% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−6% … +11%) | 13.2% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−11% … +11%) | 17.1% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −3% (−6 ms) (−4% … −1%) | 10.0% |
| ✅ | memo | TTFB | −8% (±0 ms) (−17% … +5%) | 33.7% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.6 MB/loop (−0.4 … +1.6); base +6.2 MB/loop, PR +7.4 MB/loop, unclear (warns only, so it never blocks) | 1.4 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `edc41ecda4fd4e1cfd994839fb867d450dd722cf` at merge base `edc41ec`; PR: `b414a30e026b0252231330204591720c874b482e` at `b414a30`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
