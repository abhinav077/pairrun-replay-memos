<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Transfer size | 3.1 MB | 3.6 MB | — | Larger download |
| ⚠️ | filter · filter by tag | Transfer size | 3.1 MB | 3.6 MB | — | Larger download |
| ⚠️ | memo · open a memo | Transfer size | 3.0 MB | 3.5 MB | — | Larger download |
| ℹ️ | home · open home | Requests | 65× | 52× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/preload-helper-DzyYoeor.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 65× | 52× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/preload-helper-DzyYoeor.js` | Removed request |
| ℹ️ | filter · search a word | Requests | 65× | 52× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · search a word | Requests | 1× | 0× | `GET /assets/preload-helper-DzyYoeor.js` | Removed request |
| ℹ️ | memo · open a memo | Requests | 56× | 43× | `GET /assets/:hash.js` | Fewer requests |

…and 3 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−16 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | +1% (±0 ms) (−8% … +7%) | 11.9% |
| 🟢 | home | Main-thread CPU | −6% (−57 ms) (−7% … −4%) | 5.0% |
| 🟢 | home | Server CPU | −13% (−11 ms) (−14% … −12%) | 10.0% |
| ✅ | home | Requests in all | 84 → 70 (see the table above) | any change in every run |
| ✅ | filter | LCP | −2% (−12 ms) (−3% … −1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−4 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −8% (±0 ms) (−19% … ±0%) | 18.0% |
| ✅ | filter | Main-thread CPU | −2% (−24 ms) (−3% … −1%) | 5.0% |
| 🟢 | filter | Server CPU | −17% (−24 ms) (−18% … −14%) | 10.0% |
| ✅ | filter | Requests in all | 164 → 136 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | −1% (−4 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | memo | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| 🟢 | memo | Server CPU | −13% (−6 ms) (−16% … −10%) | 10.0% |
| ✅ | memo | Requests in all | 137 → 109 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.3 MB/loop (−1.1 … +1.2); base +6.4 MB/loop, PR +6.4 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `602bf36fa68ef4ed70ba356548f0bf18dc744a3f` at merge base `602bf36`; PR: `aaceb1eaeaa5ce13c0810ce5d5ab0ea99e7fe938` at `aaceb1e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 13 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
