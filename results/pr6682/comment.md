<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-BeeiEFar.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-BeeiEFar.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-QKpQVupg.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-QKpQVupg.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-CxJRVuvm.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-CxJRVuvm.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BEiVxyOY.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BEiVxyOY.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/EditSession-BeeiEFar.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/EditSession-BeeiEFar.js` | Not compressed |

…and 30 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−13% … +4%) | 13.8% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | memo | TTFB | +15% (±0 ms) (−2% … +32%) | 38.9% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.7 … ±0.0); base +8.6 MB/loop, PR +7.8 MB/loop | 1.4 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `093c85ff4d729449c0ad93c9f513f4dec55ad81a` at merge base `093c85f`; PR: `346726f5e0e0606bd8b474d1de51974a0368e382` at `346726f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
