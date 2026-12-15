<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `GET /assets/constants-BbogTimy.js` | New request |
| ❔ | memo | TTFB | 1 ms | 1 ms | +7% (±0 ms) (±0% … +16%) | Inconclusive |
| ℹ️ | home · open home | Requests | 45× | 44× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/default-DyreAmou.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 45× | 44× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/default-DyreAmou.js` | Removed request |

…and 5 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −4% (−17 ms) (−5% … −1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −4% (−13 ms) (−6% … −3%) | 10.0% |
| ✅ | home | TTFB | +1% (±0 ms) (−7% … +10%) | 12.0% |
| ✅ | home | Main-thread CPU | −2% (−13 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | home | Requests in all | 64 → 63 (see the table above) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.096 |
| ✅ | filter | FCP | −4% (−14 ms) (−6% … −2%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−8% … +8%) | 12.9% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 124 → 122 (see the table above) | any change in every run |
| ✅ | memo | LCP | −2% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −3% (−8 ms) (−6% … −1%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 103 → 101 (see the table above) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.5 … +1.1); base +5.4 MB/loop, PR +6.1 MB/loop | 1.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3e2cba1424e252cc9582e71172e5dffc0f67b305` at merge base `3e2cba1`; PR: `935c7a841e9169ac704c0c78396a8e6048f290e6` at `935c7a8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
