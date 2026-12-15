<!-- pairrun -->
## pairrun · ⚠️ 107 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-CKPxOePQ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-CKPxOePQ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-CYITzIsE.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-CYITzIsE.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Placeholder-xIzVlbLE.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Placeholder-xIzVlbLE.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-DvSntgCk.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-DvSntgCk.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/attachment-jiegmiJp.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/attachment-jiegmiJp.js` | Not compressed |

…and 163 more in the raw results.

ℹ️ TTFB in "memo" rose with run order on base only (τ +0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−8 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−9% … +15%) | 28.0% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−10% … +9%) | 21.0% |
| ✅ | filter | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −2% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | +4% (±0 ms) (−4% … +15%) | 19.9% |
| ✅ | memo | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.8 … +1.9); base +5.6 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `43d6aa09da2bd54db6e1f516c3cdd1b9b9c685fe` at merge base `43d6aa0`; PR: `5bfab19d430a25f7daff02e1a32732ee0c9d6c5d` at `5bfab19`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
