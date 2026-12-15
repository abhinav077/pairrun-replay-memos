<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DGrL_rJC.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DGrL_rJC.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-D_swZkWU.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-D_swZkWU.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/WelcomeGuide-CHBmNDsV.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/WelcomeGuide-CHBmNDsV.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useMemoQueries-BAzpbAZ-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useMemoQueries-BAzpbAZ-.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useSpaceQueries-CzXSBZWJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useSpaceQueries-CzXSBZWJ.js` | Not compressed |

…and 45 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−7% … +13%) | 14.9% |
| ✅ | home | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−8% … +7%) | 11.5% |
| ✅ | filter | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−8% … +9%) | 32.2% |
| ✅ | memo | Main-thread CPU | −1% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.4 … +1.5); base +6.4 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.4 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cfe8a00c612c98d338b03d9eaea0b03c7d311262` at merge base `cfe8a00`; PR: `078bb76438f5bfdf17174cb9ba8e8b421a4cca62` at `078bb76`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
