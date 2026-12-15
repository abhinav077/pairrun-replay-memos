<!-- pairrun -->
## pairrun · ⚠️ 112 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-Ck_LEpXP.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-Ck_LEpXP.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CompositeRoot-krfEQIcB.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CompositeRoot-krfEQIcB.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-BTMfZtHb.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-BTMfZtHb.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BXXQTqmF.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BXXQTqmF.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-CsWeFxUj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-CsWeFxUj.js` | Not compressed |

…and 148 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+10 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.009 … +0.006) | 0.020 |
| ✅ | home | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | −6% (±0 ms) (−12% … +2%) | 10.9% |
| ✅ | home | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | TTFB | −7% (±0 ms) (−14% … ±0%) | 18.0% |
| ✅ | filter | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−9% … +13%) | 27.2% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +1.1 MB/loop (+0.2 … +2.3); base +5.6 MB/loop, PR +6.4 MB/loop, unclear (warns only, so it never blocks) | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c5071cf8fc52d55e9dbdb73fe2db5dff7c865de6` at merge base `c5071cf`; PR: `d17597890f083ed0f24d151ab159ac10601660c5` at `d175978`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
