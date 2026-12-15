<!-- pairrun -->
## pairrun · ⚠️ 76 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 44× | 49× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CompositeRoot-Dhm-oTLO.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CompositeRoot-Dhm-oTLO.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-BBsDeFtN.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-BBsDeFtN.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-DohOWvcK.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-DohOWvcK.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/alert-dialog-DCdDFplI.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/button-Cwq-tAeh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/button-Cwq-tAeh.js` | Not compressed |

…and 145 more in the raw results.

ℹ️ TTFB in "filter" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−8% … +10%) | 16.1% |
| ✅ | filter | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | −7% (±0 ms) (−21% … ±0%) | 15.6% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−2% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +1.0 MB/loop (−0.9 … +2.5); base +6.4 MB/loop, PR +7.7 MB/loop, unclear (warns only, so it never blocks) | 2.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5109ce434d9ac421e651088f442663900fb765e6` at merge base `5109ce4`; PR: `e288db4290e26b2a4d3a5e2a1533159000449cf9` at `e288db4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
