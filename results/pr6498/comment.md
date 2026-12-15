<!-- pairrun -->
## pairrun · ⚠️ 49 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-BwKlU-Zf.css` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-BwKlU-Zf.css` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-CuNPVXgs.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-CuNPVXgs.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-COSWjRrf.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-COSWjRrf.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-BGmfTrHI.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-BGmfTrHI.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/en-CJYxGA_K.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/en-CJYxGA_K.js` | Not compressed |

…and 71 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+6 ms) (−1% … +4%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−8% … +13%) | 29.1% |
| ✅ | home | Main-thread CPU | +1% (+13 ms) (±0% … +3%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 63, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 122, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−10% … +3%) | 11.5% |
| ✅ | memo | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−6% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 103, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.3 MB/loop (−1.2 … +0.4); base +6.1 MB/loop, PR +5.8 MB/loop | 1.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `341c85ce4124d588f78c8fcf42de79cabe44ccc2` at merge base `341c85c`; PR: `40f842d8b0ee33a275d96da4a8ce23f107951dd8` at `40f842d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
