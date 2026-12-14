<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 44 warnings · ❔ 1 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | filter | CLS | 0.011 | 0.058 | +0.038 (+0.029 … +0.047) | Regression |
| ⚠️ | home | Main-thread CPU | 605 ms | 671 ms | +10% (+63 ms) (+10% … +12%) | Slower |
| ⚠️ | filter | Main-thread CPU | 668 ms | 702 ms | +6% (+38 ms) (+4% … +7%) | Slower |
| ⚠️ | home · open home | Requests | 34× | 39× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-CtRstxRe.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-CtRstxRe.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-CLqFhfve.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-CLqFhfve.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BHoBjQvB.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BHoBjQvB.js` | Not compressed |

…and 82 more in the raw results.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −9% (−24 ms) (−10% … −7%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−10% … +15%) | 17.2% |
| ✅ | home | Server CPU | −3% (−1 ms) (−5% … +1%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | FCP | −8% (−22 ms) (−11% … −6%) | 10.0% |
| ✅ | filter | Server CPU | −4% (−3 ms) (−6% … −2%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | TTFB | +1% (±0 ms) (−10% … +10%) | 17.4% |
| ✅ | memo | Main-thread CPU | −1% (−2 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−2% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 106 → 104 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.5 MB/loop (−0.8 … −0.1); base +7.0 MB/loop, PR +6.5 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open home: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- home · scroll to page 2: base `diagnostics/home-base-126.step-2.png`, PR `diagnostics/home-pr-127.step-2.png`
- home · scroll to page 3: base `diagnostics/home-base-126.step-3.png`, PR `diagnostics/home-pr-127.step-3.png`
- filter · filter by tag: base `diagnostics/filter-base-130.step-1.png`, PR `diagnostics/filter-pr-131.step-1.png`
- filter · search a word: base `diagnostics/filter-base-130.step-2.png`, PR `diagnostics/filter-pr-131.step-2.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1c07e0ae5206ed14420455040ad73e8df8344a39` at merge base `1c07e0a`; PR: `cdf9083b03a9a33c6edda2fdab67aed2a554ce5e` at `cdf9083`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
