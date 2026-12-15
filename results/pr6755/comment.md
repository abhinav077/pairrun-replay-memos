<!-- pairrun -->
## pairrun · ⚠️ 68 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 39× | 42× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-CuuomjNp.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-CuuomjNp.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/WelcomeGuide-TXTnYEDU.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/WelcomeGuide-TXTnYEDU.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/button-XGdgAmwi.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/button-XGdgAmwi.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/camera-BSguWpaJ.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/format-DVyicKTn.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/format-DVyicKTn.js` | Not compressed |

…and 115 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−29 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | home | Main-thread CPU | −1% (−12 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−13% … +4%) | 12.3% |
| ✅ | filter | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | +4% (±0 ms) (−7% … +14%) | 20.0% |
| ✅ | memo | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (±0% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−2.5 … +3.0); base +6.3 MB/loop, PR +7.2 MB/loop | 3.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fd8e4880bf6ba1af0f76782ddcf8a993715b01d6` at merge base `fd8e488`; PR: `2ad025478d7d8c329710ff8ca4bdb1bcc9ee35ea` at `2ad0254`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
