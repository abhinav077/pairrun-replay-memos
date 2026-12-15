<!-- pairrun -->
## pairrun · ⚠️ 52 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 33× | 42× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-BEsZZThW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-BEsZZThW.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/deriveDefaultCreateTime-BZsrLJQF.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/image-plus-DlwPPfYh.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/parts-BTgKRMVX.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/parts-BTgKRMVX.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/pencil-DXKxKAog.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/scrollable-CqDDSPz-.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useRender-DWn-UFSn.js` | New request |

…and 117 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+22 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−10% … +4%) | 11.8% |
| ✅ | home | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … ±0%) | 10.0% |
| ✅ | filter | TTFB | −5% (±0 ms) (−13% … +4%) | 12.9% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | memo | TTFB | −1% (±0 ms) (−12% … +10%) | 16.5% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.8 MB/loop (−2.3 … +0.4); base +7.8 MB/loop, PR +6.9 MB/loop | 2.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5080a87631e00812043a337076e5ac4f3adf6918` at merge base `5080a87`; PR: `f13823f95663cd9ffae8f80e446af04000163b32` at `f13823f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
