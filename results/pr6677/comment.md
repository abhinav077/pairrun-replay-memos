<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 37× | 38× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-JnPsdsHs.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-JnPsdsHs.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useMemoQueries-B-cZVZqo.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useMemoQueries-B-cZVZqo.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 37× | 38× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/MemoListError-JnPsdsHs.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/MemoListError-JnPsdsHs.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/useMemoQueries-B-cZVZqo.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/useMemoQueries-B-cZVZqo.js` | Not compressed |

…and 26 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.004 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | +4% (±0 ms) (−7% … +8%) | 10.5% |
| ✅ | home | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +3% (+2 ms) (±0% … +8%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−14% … +8%) | 50.4% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−4% … +1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−11% … +1%) | 16.4% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−6% … +5%) | 10.5% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.6 … +1.7); base +6.9 MB/loop, PR +7.3 MB/loop, unclear (warns only, so it never blocks) | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `03ea0476b36330590857cc646d41a470d291f242` at merge base `03ea047`; PR: `9e0418344b64647e6df3176ffb7cba871aa87335` at `9e04183`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
