<!-- pairrun -->
## pairrun · ⚠️ 25 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-GXNWyflw.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-GXNWyflw.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-BulJtR-g.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-BulJtR-g.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/WelcomeGuide-jsGaf_Bd.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/WelcomeGuide-jsGaf_Bd.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/index-CzIiBbhd.css` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/index-CzIiBbhd.css` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/EditSession-GXNWyflw.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/EditSession-GXNWyflw.js` | Not compressed |

…and 29 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+11 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +2% (+12 ms) (+1% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.019 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−12% … +6%) | 23.3% |
| ✅ | filter | Main-thread CPU | +1% (+11 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (−2 ms) (−3% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−10% … +5%) | 26.4% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.5 MB/loop (−1.4 … +0.9); base +7.2 MB/loop, PR +6.3 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `24b2d2cf506648171bdc79b0944f86acbd2aafb3` at merge base `24b2d2c`; PR: `f1c8c467595edc33b32997e9c1107a7850fc4c0f` at `f1c8c46`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
