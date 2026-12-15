<!-- pairrun -->
## pairrun · ⚠️ 107 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 41× | 49× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/FloatingPortalLite-BrEQNXxL.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/InstanceContext-ChSbmVe_.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/InstanceContext-ChSbmVe_.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-DgVnzagc.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-DgVnzagc.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-QW-XoFKs.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-QW-XoFKs.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PreviewImageDialog-CGEfHHT-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PreviewImageDialog-CGEfHHT-.js` | Not compressed |

…and 157 more in the raw results.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−14% … +15%) | 44.2% |
| ✅ | home | Main-thread CPU | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | home | Server CPU | +4% (+2 ms) (±0% … +7%) | 10.0% |
| ✅ | home | Requests in all | 71 → 82 (see the table above) | any change in every run |
| ✅ | filter | LCP | +1% (+5 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | filter | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | +2% (+2 ms) (−1% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 138 → 160 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−8% … +5%) | 10.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (−1% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 111 → 131 (see the table above) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.4 … +0.4); base +6.7 MB/loop, PR +6.6 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a4c5df9c5cb43e868c9593c8a33da84f88d1e27a` at merge base `a4c5df9`; PR: `c31ba86bc684e091ce59c458b65434c861d75a51` at `c31ba86`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
