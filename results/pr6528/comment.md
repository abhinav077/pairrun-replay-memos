<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 120 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 552 ms | 2,658 ms | +382% (+2,108 ms) (+378% … +385%) | Regression |
| ⚠️ | home · open home | Requests | 30× | 36× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AudioAttachmentItem-DpLQqCkU.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AudioAttachmentItem-DpLQqCkU.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/CustomIcon-BcrNeEmQ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/CustomIcon-BcrNeEmQ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/Home-zovQSeHs.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/Home-zovQSeHs.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/MemoView-leITGIuZ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/MemoView-leITGIuZ.js` | Not compressed |

…and 207 more in the raw results.

🖼️ **home:** LCP element `div.w-full.flex > div.relative.w-full > div.memo-content-root.mbe-root > p.mbe-block.mbe-paragraph` (the same on base)

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+7 ms) (+1% … +3%) | 10.0% |
| ✅ | home | TTFB | −9% (±0 ms) (−20% … +3%) | 20.6% |
| ✅ | home | Main-thread CPU | +2% (+18 ms) (+1% … +3%) | 5.0% |
| ✅ | home | Server CPU | +1% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | home | Requests in all | 69 → 71 (see the table above) | any change in every run |
| ✅ | filter | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +2% (+6 ms) (±0% … +3%) | 10.0% |
| ✅ | filter | TTFB | ±0% (±0 ms) (−12% … +12%) | 21.3% |
| ✅ | filter | Main-thread CPU | +2% (+21 ms) (+1% … +4%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 134 → 138 (see the table above) | any change in every run |
| ✅ | memo | LCP | +2% (+6 ms) (±0% … +4%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +4% (+10 ms) (+1% … +6%) | 10.0% |
| ✅ | memo | TTFB | −6% (±0 ms) (−16% … +6%) | 20.7% |
| ✅ | memo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | memo | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | memo | Requests in all | 107 → 111 (see the table above) | any change in every run |
| ✅ | home | Memory growth | +0.1 MB/loop (−1.0 … +1.5); base +5.1 MB/loop, PR +5.4 MB/loop | 1.8 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open home: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- home · scroll to page 2: base `diagnostics/home-base-126.step-2.png`, PR `diagnostics/home-pr-127.step-2.png`
- home · scroll to page 3: base `diagnostics/home-base-126.step-3.png`, PR `diagnostics/home-pr-127.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `da7c1990edb5419e6a7c29c87fa02a72ba033522` at merge base `da7c199`; PR: `c3ee01b2990c4234f439e2ebc7d9e572dd1e1844` at `c3ee01b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
