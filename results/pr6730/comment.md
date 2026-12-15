<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-DqRGVdoO.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-DqRGVdoO.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-CCbZ-Zio.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-CCbZ-Zio.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-bEOOtfda.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-bEOOtfda.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-BxCIgDkt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-BxCIgDkt.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/Home-DqRGVdoO.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/Home-DqRGVdoO.js` | Not compressed |

…and 29 more in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.005) | 0.020 |
| ✅ | home | FCP | −2% (−5 ms) (−5% … ±0%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−5% … +4%) | 10.4% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−3% … +2%) | 5.0% |
| ✅ | home | Server CPU | −3% (−1 ms) (−6% … +3%) | 10.0% |
| ✅ | home | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−15% … +9%) | 18.8% |
| ✅ | filter | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 138, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +2% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +3% (+6 ms) (−2% … +5%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−10% … +4%) | 20.1% |
| ✅ | memo | Main-thread CPU | +2% (+7 ms) (+1% … +3%) | 5.0% |
| ✅ | memo | Server CPU | +1% (±0 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | Requests in all | 111, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.4 MB/loop (−0.2 … +1.1); base +6.5 MB/loop, PR +6.9 MB/loop, unclear (warns only, so it never blocks) | 1.0 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5b7c22b8d42d939bb00648e72535564ef766f7cb` at merge base `5b7c22b`; PR: `c963cd06a3bcbf71eae38420d912840032e361df` at `c963cd0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
