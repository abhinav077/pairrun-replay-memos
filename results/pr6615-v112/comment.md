<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 62× | 64× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · filter by tag | Requests | 62× | 64× | `GET /assets/:hash.js` | More requests |
| ⚠️ | filter · search a word | Requests | 62× | 64× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open a memo | Requests | 53× | 55× | `GET /assets/:hash.js` | More requests |
| ⚠️ | memo · open another memo | Requests | 50× | 52× | `GET /assets/:hash.js` | More requests |
| ❔ | filter | TTFB | 2 ms | 2 ms | +4% (±0 ms) (±0% … +12%) | Inconclusive |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/CompositeRoot-CcyMnuyz.js` | Removed request |
| ℹ️ | home · open home | Requests | 1× | 0× | `GET /assets/toast-DsjiZsef.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/CompositeRoot-CcyMnuyz.js` | Removed request |
| ℹ️ | filter · filter by tag | Requests | 1× | 0× | `GET /assets/toast-DsjiZsef.js` | Removed request |

…and 6 more in the raw results.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.54 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "filter" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "memo" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "memo" fell with run order on PR only (τ −0.67), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−3% … +9%) | 10.7% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +3% (+10 ms) (−2% … +5%) | 10.0% |
| ✅ | filter | Main-thread CPU | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | −1% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−9% … +6%) | 34.3% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 133, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.2 MB/loop (−0.4 … +0.4); base +6.4 MB/loop, PR +6.4 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c5071cf8fc52d55e9dbdb73fe2db5dff7c865de6` at merge base `c5071cf`; PR: `d17597890f083ed0f24d151ab159ac10601660c5` at `d175978`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 41 s · raw samples: `result.json in the pairrun-results artifact`
</details>
