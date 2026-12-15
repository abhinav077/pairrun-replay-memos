<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 4 warnings · ❔ 1 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | filter | CLS | 0.011 | 0.040 | +0.038 (+0.029 … +0.043) | Regression |
| ⚠️ | home | Main-thread CPU | 694 ms | 752 ms | +10% (+68 ms) (+8% … +11%) | Slower |
| ⚠️ | home · open home | Requests | 45× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 45× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 45× | 46× | `GET /assets/:hash.js` | More requests |
| ❔ | filter | Main-thread CPU | 765 ms | 801 ms | +5% (+36 ms) (+4% … +6%) | Inconclusive |
| ℹ️ | home · open home | Requests | 3× | 2× | `GET /assets/:hash.css` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 3× | 2× | `GET /assets/:hash.css` | Fewer requests |
| ℹ️ | filter · search a word | Requests | 3× | 2× | `GET /assets/:hash.css` | Fewer requests |
| ℹ️ | memo · open a memo | Requests | 2× | 1× | `GET /assets/:hash.css` | Fewer requests |

…and 1 more in the raw results.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −8% (−24 ms) (−9% … −6%) | 10.0% |
| ✅ | home | TTFB | −2% (±0 ms) (−18% … +13%) | 32.6% |
| ✅ | home | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | FCP | −7% (−22 ms) (−8% … −5%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−9% … +16%) | 21.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−5% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | memo | TTFB | −1% (±0 ms) (−12% … +15%) | 18.9% |
| ✅ | memo | Main-thread CPU | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −4% (−1 ms) (−9% … ±0%) | 10.0% |
| ✅ | memo | Requests in all | 106 → 104 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.3 MB/loop (−1.0 … +0.5); base +7.0 MB/loop, PR +6.5 MB/loop | 1.2 MB/loop |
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

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1c07e0ae5206ed14420455040ad73e8df8344a39` at merge base `1c07e0a`; PR: `cdf9083b03a9a33c6edda2fdab67aed2a554ce5e` at `cdf9083`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
