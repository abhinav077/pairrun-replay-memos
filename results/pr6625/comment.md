<!-- pairrun -->
## pairrun · ⚠️ 120 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-CrAuatMd.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-CrAuatMd.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIconPicker-woPFcpjY.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIconPicker-woPFcpjY.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-CzXCW_-t.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-CzXCW_-t.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoListError-BpsFDREX.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoListError-BpsFDREX.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-BYTaeswb.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-BYTaeswb.js` | Not compressed |

…and 194 more in the raw results.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+20 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.010 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+10 ms) (+1% … +5%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−10% … +12%) | 18.4% |
| ✅ | home | Main-thread CPU | +2% (+17 ms) (+1% … +4%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 83 → 84 (see the table above) | any change in every run |
| ✅ | filter | LCP | +3% (+12 ms) (±0% … +4%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | Main-thread CPU | +3% (+25 ms) (+2% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +3% (+3 ms) (±0% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 162 → 164 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | memo | TTFB | −9% (±0 ms) (−21% … +4%) | 27.3% |
| ✅ | memo | Main-thread CPU | +4% (+18 ms) (+3% … +5%) | 5.0% |
| ✅ | memo | Requests in all | 133 → 135 (see the table above) | any change in every run |
| ✅ | home | Memory growth | −0.4 MB/loop (−1.7 … +0.6); base +6.4 MB/loop, PR +6.4 MB/loop | 1.7 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `940bf964669aabfce20f3eb29c87a15b001804ee` at merge base `940bf96`; PR: `5209e935d00297f002c41fe04483c70e75432e04` at `5209e93`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
