<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-C_fIRAYt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-C_fIRAYt.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-C-zjiRo-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-C-zjiRo-.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/dialog-DZWCfyMq.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/dialog-DZWCfyMq.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-C_fIRAYt.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-C_fIRAYt.js` | Not compressed |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `GET /assets/Home-C-zjiRo-.js` | New request |
| ⚠️ | filter · filter by tag | Compression | not requested | not compressed | `GET /assets/Home-C-zjiRo-.js` | Not compressed |

…and 24 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (+12 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−14% … +4%) | 18.3% |
| ✅ | home | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−6% … +3%) | 10.0% |
| ✅ | home | Requests in all | 64, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | −1% (−5 ms) (−3% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (−0.009 … +0.009) | 0.020 |
| ✅ | filter | FCP | −1% (−2 ms) (−2% … ±0%) | 10.0% |
| ✅ | filter | TTFB | −1% (±0 ms) (−9% … +16%) | 19.8% |
| ✅ | filter | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | filter | Requests in all | 124, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (±0 ms) (−3% … +1%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | memo | TTFB | −7% (±0 ms) (−17% … +4%) | 15.7% |
| ✅ | memo | Main-thread CPU | +2% (+9 ms) (−1% … +4%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−1% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 104, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−0.9 … −0.1); base +6.4 MB/loop, PR +6.1 MB/loop | 0.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `792218c397c192ffe55c2c8a7c71b00133fcc1bd` at merge base `792218c`; PR: `9466ac7da913264a9bc0c7577bbd56ec4eb8abc9` at `9466ac7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
