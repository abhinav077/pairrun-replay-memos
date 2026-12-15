<!-- pairrun -->
## pairrun · ⚠️ 89 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 45× | 48× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DILhrliq.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DILhrliq.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-ETxcbXTN.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-ETxcbXTN.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-BoVJoS_D.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-BoVJoS_D.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-CktMaaTl.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-CktMaaTl.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-RcyvuXH-.js` | New request |

…and 152 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−20 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … +0.010) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | +7% (±0 ms) (−3% … +21%) | 44.3% |
| ✅ | home | Main-thread CPU | −2% (−15 ms) (−3% … ±0%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 84, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (−2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | −3% (±0 ms) (−10% … +4%) | 11.9% |
| ✅ | filter | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | filter | Server CPU | −1% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | filter | Requests in all | 164, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +1%) | 10.0% |
| ✅ | memo | TTFB | −4% (±0 ms) (−12% … +6%) | 14.0% |
| ✅ | memo | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | −2% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | memo | Requests in all | 137, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−2.1 … +1.0); base +5.6 MB/loop, PR +6.4 MB/loop | 2.2 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `28151e9daecb667e5e97c06b74dee118200de3c4` at merge base `28151e9`; PR: `b97aae506a7edbce8459ac21dbdbfe810681a848` at `b97aae5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
