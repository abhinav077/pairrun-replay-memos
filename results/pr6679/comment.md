<!-- pairrun -->
## pairrun · ⚠️ 82 warnings · ❔ 5 inconclusive · ✅ 17 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 1× | 2× | `GET /assets/:hash.css` | More requests |
| ⚠️ | home · open home | Requests | 35× | 39× | `GET /assets/:hash.js` | More requests |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/EditSession-CgmyXjMh.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/EditSession-CgmyXjMh.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/NewMemoContext-BrjWxdWC.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/NewMemoContext-BrjWxdWC.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/OfflineUnavailable-BdgPvvhF.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/PagedMemoList-CXmgKZVJ.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/PagedMemoList-CXmgKZVJ.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/code-xml-DeuXYEsf.js` | New request |

…and 152 more in the raw results.

📍 **home · open home** · More requests `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **home · open home** · More requests `GET /assets/:hash.js` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **filter · filter by tag** · More requests `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **filter · filter by tag** · More requests `GET /assets/:hash.js` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **filter · search a word** · More requests `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **filter · search a word** · More requests `GET /assets/:hash.js` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **memo · open a memo** · New request `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **memo · open a memo** · Not compressed `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **memo · open a memo** · More requests `GET /assets/:hash.js` → `docs/design/offline-mode.md:60` *(in your diff)*
📍 **memo · open another memo** · New request `GET /assets/:hash.css` → `docs/design/offline-mode.md:60` *(in your diff)*
…and 1 more causes in the raw results.

<details><summary>17 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+20 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+10 ms) (+1% … +4%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−4% … +11%) | 13.2% |
| ✅ | home | Main-thread CPU | +3% (+21 ms) (+2% … +4%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−3% … +5%) | 10.0% |
| ✅ | home | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | filter | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | filter | Main-thread CPU | +3% (+22 ms) (+1% … +5%) | 5.0% |
| ✅ | filter | Server CPU | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | filter | Requests in all | 136, unchanged (every run) | any change in every run |
| ✅ | memo | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | memo | FCP | +4% (+12 ms) (+3% … +6%) | 10.0% |
| ✅ | memo | Requests in all | 109, unchanged (every run) | any change in every run |
| ✅ | home | Memory growth | −0.3 MB/loop (−1.3 … +0.7); base +7.2 MB/loop, PR +6.9 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ec1f5dcaa6f55bf464ca68fbed6833a07302680d` at merge base `ec1f5dc`; PR: `4a1779dc02fd76be45d269c046f3fe65b12789b0` at `4a1779d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 10 s · raw samples: `result.json in the pairrun-results artifact`
</details>
