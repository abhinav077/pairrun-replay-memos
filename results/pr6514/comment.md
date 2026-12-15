<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-BEXerxXv.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-BEXerxXv.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-DCeyjBLw.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-DCeyjBLw.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-BPa_qfu-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-BPa_qfu-.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/deriveDefaultCreateTime-CEcEECem.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/en-CknwvIrz.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/en-CknwvIrz.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoListError-BEXerxXv.js` | New request |

…and 47 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−14% … +12%) | 20.1% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | home | Requests in all | 69, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−12% … +14%) | 35.2% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 134, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | −7% (±0 ms) (−14% … +3%) | 15.9% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 107, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.3 MB/loop (−0.4 … +1.4); base +5.4 MB/loop, PR +6.1 MB/loop, unclear (warns only, so it never blocks) | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `45f04cc4eef287a96ca2da13b44a77fc5c909342` at merge base `45f04cc`; PR: `d733dd4a479f61f08429e2a489a21d5ce2f00013` at `d733dd4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
