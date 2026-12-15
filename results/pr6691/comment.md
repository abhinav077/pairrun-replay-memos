<!-- pairrun -->
## pairrun · ⚠️ 61 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 41× | 42× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-DMpkONsu.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-DMpkONsu.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/OfflineUnavailable-BxvYVBOc.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/circle-exclamation-point-CVYuAQML.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/message-square-CgtayENv.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/pending-files-CehBBHCv.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/pending-files-CehBBHCv.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/useLabelableId-nWAvshvE.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/useLabelableId-nWAvshvE.js` | Not compressed |

…and 93 more in the raw results.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | home | Main-thread CPU | −1% (−5 ms) (−3% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | home | Requests in all | 70 → 71 (see the table above) | any change in every run |
| ✅ | filter | LCP | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −2% (±0 ms) (−14% … +16%) | 30.6% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 136 → 138 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | TTFB | +2% (±0 ms) (−11% … +24%) | 28.1% |
| ✅ | memo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 109 → 111 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.3 … +0.4); base +7.3 MB/loop, PR +6.5 MB/loop | 1.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9d7ae0505c39daabcd5bdb8d0a1e09de3505f6ce` at merge base `9d7ae05`; PR: `f812b659a29fe037c15036342a1f094b1b665d5e` at `f812b65`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
