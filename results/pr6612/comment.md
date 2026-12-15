<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 49× | 50× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-DjhPkygF.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-DjhPkygF.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BwhqzBeq.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BwhqzBeq.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoViewContext-BKLYYbNG.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoViewContext-BKLYYbNG.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 49× | 50× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/EditSession-DjhPkygF.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/EditSession-DjhPkygF.js` | Not compressed |

…and 34 more in the raw results.

ℹ️ 3 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−14% … +4%) | 24.6% |
| ✅ | home | Main-thread CPU | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−3% … +6%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (−2% … +5%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+3 ms) (−3% … +6%) | 10.0% |
| ✅ | filter | TTFB | −5% (±0 ms) (−11% … +9%) | 16.6% |
| ✅ | filter | Main-thread CPU | +2% (+16 ms) (±0% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (±0% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−4 ms) (−4% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −3% (−6 ms) (−7% … +2%) | 10.0% |
| ✅ | memo | TTFB | −3% (±0 ms) (−11% … +7%) | 13.5% |
| ✅ | memo | Main-thread CPU | +2% (+9 ms) (−1% … +5%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.8 MB/loop (−1.9 … +0.6); base +6.4 MB/loop, PR +6.4 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `39049d7e4c9063eb550185da15bd179158563e48` at merge base `39049d7`; PR: `6b84d2fa9bed2339a54aab73b5abcabaddfa1798` at `6b84d2f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
