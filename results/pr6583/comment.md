<!-- pairrun -->
## pairrun · ⚠️ 13 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 43× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-BfphHVgS.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-BfphHVgS.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 43× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-BfphHVgS.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-BfphHVgS.js` | Not compressed |
| ⚠️ | filter · search a word | Requests | 43× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-BfphHVgS.js` | New request |
| ⚠️ | memo · open a memo | Requests | 38× | 39× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-BfphHVgS.js` | New request |

…and 19 more in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ FCP in "home" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | −8% (±0 ms) (−24% … ±0%) | 30.1% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−3% … +5%) | 10.0% |
| ✅ | home | Requests in all | 81, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +2% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | filter | TTFB | +2% (±0 ms) (−4% … +9%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 158, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−11% … +14%) | 24.0% |
| ✅ | memo | Main-thread CPU | +1% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +4% (+1 ms) (+2% … +10%) | 10.0% |
| ✅ | memo | Requests in all | 131, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (±0.0 … +0.9); base +7.2 MB/loop, PR +7.7 MB/loop, unclear (warns only, so it never blocks) | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6c1be091f85eab47f090d7b1a7b2351fd06b52ed` at merge base `6c1be09`; PR: `24ff3e615d12aa8dca792c1fefeb594797095c34` at `24ff3e6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
