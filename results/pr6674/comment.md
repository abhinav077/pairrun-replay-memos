<!-- pairrun -->
## pairrun · ⚠️ 96 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-BxCnLYeM.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-BxCnLYeM.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-CzfaQxIR.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-CzfaQxIR.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CompositeRoot-BLRnnmvQ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CompositeRoot-BLRnnmvQ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-C_eoInQT.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-C_eoInQT.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-DDPcmIiI.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-DDPcmIiI.js` | Not compressed |

…and 154 more in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−2% … +3%) | 5.0% |
| ✅ | home | Server CPU | +2% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+3 ms) (−1% … +3%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−7% … +13%) | 22.4% |
| ✅ | filter | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | Server CPU | −1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−7% … +8%) | 21.6% |
| ✅ | memo | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ❔ | home | Memory growth | +0.2 MB/loop (−0.4 … +0.8); base +7.2 MB/loop, PR +7.2 MB/loop, unclear (warns only, so it never blocks) | 0.8 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f96fc259fdbb043d7b62af5be961b1940643208d` at merge base `f96fc25`; PR: `82c8c38163bf3d56ebe332b2b7275961d114b1c9` at `82c8c38`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
