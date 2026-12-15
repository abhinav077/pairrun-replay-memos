<!-- pairrun -->
## pairrun · ⚠️ 62 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 2× | 3× | `GET /assets/:hash.css` | More requests |
| ⚠️ | home · open home | Requests | 29× | 30× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DOsmBXpn.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DOsmBXpn.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-BWxZTOPA.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-BWxZTOPA.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BBDzXpFt.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BBDzXpFt.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BSl-yNse.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BSl-yNse.js` | Not compressed |

…and 93 more in the raw results.

ℹ️ LCP in "filter" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−13 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | −4% (±0 ms) (−20% … +15%) | 42.6% |
| ✅ | home | Main-thread CPU | +1% (+7 ms) (−1% … +3%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 61, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +2% (+9 ms) (+1% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | filter | TTFB | −12% (±0 ms) (−27% … −4%) | 26.5% |
| ✅ | filter | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | Server CPU | −2% (−2 ms) (−5% … ±0%) | 10.0% |
| ✅ | filter | Requests in all | 118, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +2% (+6 ms) (±0% … +5%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−14% … +20%) | 32.3% |
| ✅ | memo | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | memo | Server CPU | +2% (+1 ms) (−1% … +8%) | 10.0% |
| ✅ | memo | Requests in all | 102, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | +0.1 MB/loop (±0.0 … +0.4); base +6.9 MB/loop, PR +6.9 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `92fc171a2c39ba444ed5a552896262d3048a7ea4` at merge base `92fc171`; PR: `6bd7475d40e5f42c6b5a4a3a880ea7a9b24a0ea9` at `6bd7475`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
