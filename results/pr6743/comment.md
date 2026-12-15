<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 41× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 41× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 41× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 34× | 37× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 31× | 34× | `GET /assets/:hash.js` | More requests |
| ❔ | filter | TTFB | 1 ms | 1 ms | +9% (±0 ms) (−4% … +20%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/AudioAttachmentItem-BzbDDFOV.js` | Removed request |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/EditSession-BKBzJPQ_.js` | Removed request |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/Home-BCCQjMsr.js` | Removed request |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/NewMemoContext-sMgUEDHM.js` | Removed request |

…and 17 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−8% … +9%) | 16.8% |
| ✅ | home | Main-thread CPU | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | +0.014 (±0.000 … +0.019) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | −9% (±0 ms) (−23% … +4%) | 30.1% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−1.2 … +1.4); base +7.2 MB/loop, PR +8.1 MB/loop | 1.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `974a5242a37204836b06cbcbc5369834dc1423b6` at merge base `974a524`; PR: `0ad871a60306900bdc021b542e1f1848e93ebea7` at `0ad871a`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
