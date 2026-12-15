<!-- pairrun -->
## pairrun · ⚠️ 13 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 44× | 48× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-IJoITNTt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-IJoITNTt.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 44× | 48× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/NewMemoContext-IJoITNTt.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/NewMemoContext-IJoITNTt.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 44× | 48× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/NewMemoContext-IJoITNTt.js` | New request |
| ⚠️ | memo · open a memo | Requests | 39× | 41× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/NewMemoContext-IJoITNTt.js` | New request |

…and 25 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−4% … +3%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−7% … ±0%) | 10.0% |
| ✅ | filter | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−4% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−9% … +4%) | 16.5% |
| ✅ | memo | Main-thread CPU | −2% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.6 … +1.2); base +6.4 MB/loop, PR +6.4 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `efae739e55fd0a1fca66c182a42440d600400294` at merge base `efae739`; PR: `f87316f2d35f1447ed2615b6f13b575b1b8567f8` at `f87316f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
