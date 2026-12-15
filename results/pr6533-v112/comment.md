<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 54× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 54× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 54× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 45× | 55× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 42× | 52× | `GET /assets/:hash.js` | More requests |
| ❔ | filter | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−3% … +16%) | Inconclusive |

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.51 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "filter" fell with run order on PR only (τ −0.50), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+10 ms) (+1% … +4%) | 10.0% |
| ✅ | home | TTFB | −2% (±0 ms) (−12% … +12%) | 17.1% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +6%) | 10.0% |
| ✅ | home | Requests in all | 71 → 82 (see the table above) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | Main-thread CPU | +1% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | +4% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 138 → 160 (see the table above) | any change in every run |
| ✅ | memo | LCP | +3% (+10 ms) (+1% … +5%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−12% … +15%) | 18.5% |
| ✅ | memo | Main-thread CPU | +2% (+13 ms) (±0% … +5%) | 5.0% |
| ✅ | memo | Server CPU | +3% (+1 ms) (±0% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 111 → 131 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −1.2 MB/loop (−1.8 … −0.6); base +6.6 MB/loop, PR +5.4 MB/loop | 1.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a4c5df9c5cb43e868c9593c8a33da84f88d1e27a` at merge base `a4c5df9`; PR: `c31ba86bc684e091ce59c458b65434c861d75a51` at `c31ba86`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 52 s · raw samples: `result.json in the pairrun-results artifact`
</details>
