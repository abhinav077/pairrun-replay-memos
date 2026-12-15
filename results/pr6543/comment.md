<!-- pairrun -->
## pairrun · ⚠️ 76 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 43× | 48× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-BCpFpfcR.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-BCpFpfcR.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-DfOVGyVJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-DfOVGyVJ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-i_wbyicx.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-i_wbyicx.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-CAHILGwA.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-CAHILGwA.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-KsTtWsWg.js` | New request |

…and 146 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+5 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | −6% (±0 ms) (−18% … ±0%) | 14.9% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Requests in all | 82, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +6% (±0 ms) (−2% … +11%) | 19.9% |
| ✅ | filter | Main-thread CPU | +1% (+11 ms) (±0% … +3%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | filter | Requests in all | 160, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | memo | Main-thread CPU | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.8 … +1.6); base +6.2 MB/loop, PR +6.2 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b0face2629f2f0f2608b55d8136e3f1ccbd4050` at merge base `1b0face`; PR: `ca97b99def177a038ce92eb74881e12c88196e9c` at `ca97b99`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
