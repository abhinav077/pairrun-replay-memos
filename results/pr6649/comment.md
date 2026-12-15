<!-- pairrun -->
## pairrun · ⚠️ 116 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-D_aqZEVi.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-D_aqZEVi.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIconPicker-CjbY_VnH.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIconPicker-CjbY_VnH.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BcUlCcWo.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BcUlCcWo.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-BgKTAe_o.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-BgKTAe_o.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BCxXgJOW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BCxXgJOW.js` | Not compressed |

…and 169 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | −8% (±0 ms) (−14% … +1%) | 13.1% |
| ✅ | home | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−11% … +16%) | 32.0% |
| ✅ | filter | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (−1% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | TTFB | −7% (±0 ms) (−13% … +2%) | 13.2% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−2% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −3% (−1 ms) (−9% … +1%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−1.3 … +0.8); base +6.4 MB/loop, PR +6.4 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `05168b4b51589bb70ecaca406c3be4a482700786` at merge base `05168b4`; PR: `97b1ae88e196b242dff1f943907f102090337a30` at `97b1ae8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
