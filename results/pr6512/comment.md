<!-- pairrun -->
## pairrun · ⚠️ 58 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-DIPmjAyJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-DIPmjAyJ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-CduxxXnt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-CduxxXnt.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-RpghxKTc.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-RpghxKTc.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-CJXRFAsA.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-CJXRFAsA.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/UserAvatar-ByDkOLPc.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/UserAvatar-ByDkOLPc.js` | Not compressed |

…and 81 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−4 ms) (−2% … ±0%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−16% … +13%) | 27.5% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −8% (±0 ms) (−15% … +4%) | 15.0% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +2% (+6 ms) (±0% … +4%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | +8% (±0 ms) (−3% … +25%) | 32.2% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−7% … +4%) | 10.2% |
| ✅ | memo | Requests in all | 101, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.2 MB/loop (−0.9 … +0.9); base +6.5 MB/loop, PR +6.1 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fc48b5dade83f726e89cb5f6ed5331d48c1ca27b` at merge base `fc48b5d`; PR: `adf8486d4feb080473a8a9a239ffbefd6508a2be` at `adf8486`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
