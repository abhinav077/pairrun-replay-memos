<!-- pairrun -->
## pairrun · ⚠️ 55 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 27× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BEaoXvlt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BEaoXvlt.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Placeholder-CllgfXsW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Placeholder-CllgfXsW.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-DruQOxbG.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-DruQOxbG.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/UserAvatar-NnFJXaIW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/UserAvatar-NnFJXaIW.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |

…and 100 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −3% (−12 ms) (−4% … −1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −4% (−12 ms) (−6% … −3%) | 10.0% |
| ✅ | home | TTFB | −8% (±0 ms) (−30% … +12%) | 40.8% |
| ✅ | home | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 64 → 63 (see the table above) | any change in every run |
| ✅ | filter | LCP | −3% (−12 ms) (−4% … −2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −4% (−11 ms) (−5% … −2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−11% … +10%) | 18.7% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+1 ms) (±0% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 124 → 122 (see the table above) | any change in every run |
| ✅ | memo | LCP | −3% (−8 ms) (−4% … −1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −6% (−14 ms) (−9% … −4%) | 10.0% |
| ✅ | memo | TTFB | −10% (±0 ms) (−18% … +8%) | 27.5% |
| ✅ | memo | Main-thread CPU | −1% (−4 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 103 → 101 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.2 … +0.5); base +6.1 MB/loop, PR +6.1 MB/loop | 1.1 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3e2cba1424e252cc9582e71172e5dffc0f67b305` at merge base `3e2cba1`; PR: `935c7a841e9169ac704c0c78396a8e6048f290e6` at `935c7a8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
