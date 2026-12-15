<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DivvHjqq.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DivvHjqq.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-DHIuukJW.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-DHIuukJW.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-DgQSwdfk.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-DgQSwdfk.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-DBUMl-u_.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-DBUMl-u_.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DivvHjqq.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DivvHjqq.js` | Not compressed |

…and 30 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.005 … ±0.000) | 0.055 |
| ✅ | home | FCP | +2% (+8 ms) (−1% … +5%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +4%) | 11.9% |
| ✅ | home | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.046 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−8% … +5%) | 17.9% |
| ✅ | filter | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−1 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.7 … +0.2); base +7.3 MB/loop, PR +6.5 MB/loop | 0.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f9ac2b02249df12877cc34dbd6dc55f47846afa9` at merge base `f9ac2b0`; PR: `c835689f4250edc4e2690f2af1b2c9e6a8796cb1` at `c835689`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 10 s · raw samples: `result.json in the pairrun-results artifact`
</details>
