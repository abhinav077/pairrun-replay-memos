<!-- pairrun -->
## pairrun · ⚠️ 52 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 36× | 41× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/FloatingPortalLite-DRqwcmwi.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-CsPVJBUA.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-CsPVJBUA.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NotFound-7_kiWfXh.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/WelcomeGuide-DLGsgkma.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/WelcomeGuide-DLGsgkma.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/index-CpCvmFNf.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/index-CpCvmFNf.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useOpenInteractionType-DIfje-Rs.js` | New request |

…and 100 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−14% … +4%) | 16.3% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −5% (±0 ms) (−14% … +13%) | 23.1% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−13% … +18%) | 23.3% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−6% … +10%) | 12.7% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.4 … +1.6); base +6.3 MB/loop, PR +6.7 MB/loop, unclear (warns only, so it never blocks) | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0b152c4ba52e8eab4ebf6eea1331e79c47d6a720` at merge base `0b152c4`; PR: `9ae0fac72bd628a59e2974ffa123f0c41ac9b7b8` at `9ae0fac`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
