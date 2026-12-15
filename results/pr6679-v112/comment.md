<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `POST /memos.api.UserService/GetUserUsage` | New request |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `POST /memos.api.UserService/GetUserUsage` | New request |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `POST /memos.api.UserService/GetUserUsage` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `POST /memos.api.UserService/GetUserUsage` | New request |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `POST /memos.api.UserService/GetUserUsage` | New request |
| ❔ | memo | LCP | 416 ms | 432 ms | +5% (+20 ms) (+3% … +6%) | Inconclusive |
| ❔ | memo | Main-thread CPU | 601 ms | 624 ms | +4% (+24 ms) (+3% … +5%) | Inconclusive |
| ❔ | memo | Server CPU | 42 ms | 43 ms | +6% (+3 ms) (+2% … +12%) | Inconclusive |
| ℹ️ | home · open home | Requests | 52× | 51× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | filter · filter by tag | Requests | 52× | 51× | `GET /assets/:hash.js` | Fewer requests |

…and 3 more in the raw results.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+14 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | +1% (+6 ms) (+1% … +2%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−10% … +4%) | 10.8% |
| ✅ | home | Main-thread CPU | +3% (+27 ms) (+1% … +5%) | 5.0% |
| ✅ | home | Server CPU | +3% (+2 ms) (±0% … +5%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +3% (+16 ms) (+2% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+10 ms) (+1% … +4%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−7% … +7%) | 10.9% |
| ✅ | filter | Main-thread CPU | +3% (+26 ms) (+2% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+3 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +4% (+12 ms) (+2% … +5%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−9% … +4%) | 11.2% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.1 MB/loop (−0.8 … +0.9); base +6.4 MB/loop, PR +5.6 MB/loop | 1.3 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ec1f5dcaa6f55bf464ca68fbed6833a07302680d` at merge base `ec1f5dc`; PR: `4a1779dc02fd76be45d269c046f3fe65b12789b0` at `4a1779d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
