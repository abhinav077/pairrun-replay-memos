<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 44× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DRZIHFCP.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DRZIHFCP.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-COFNYXqf.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-COFNYXqf.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-PjCwlzug.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-PjCwlzug.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-CBF-JPyj.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-CBF-JPyj.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 44× | 46× | `GET /assets/:hash.js` | More requests |

…and 46 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+4 ms) (±0% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−17% … +7%) | 20.5% |
| ✅ | home | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | home | Requests in all | 83, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | filter | TTFB | −4% (±0 ms) (−12% … +7%) | 13.7% |
| ✅ | filter | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 162, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | memo | TTFB | −8% (±0 ms) (−18% … +4%) | 21.2% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −1% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 135, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2eaa03ded42bfb1122027cefbe21cec4c4c62efe` at merge base `2eaa03d`; PR: `6b2ffaac9d20fc338807e65d2748b7c8f669614e` at `6b2ffaa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
