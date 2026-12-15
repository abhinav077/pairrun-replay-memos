<!-- pairrun -->
## pairrun · ⚠️ 77 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/AuthContext-DeVamZH-.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/AuthContext-DeVamZH-.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/attachment_service_pb-BHRRtlSN.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/attachment_service_pb-BHRRtlSN.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/code-xml-BQJXOtVo.js` | New request |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/en-Ctg_uw_e.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/en-Ctg_uw_e.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/error-ClBSrlzS.js` | New request |
| ⚠️ | home · open home | Compression | not requested | not compressed | `GET /assets/error-ClBSrlzS.js` | Not compressed |
| ⚠️ | home · open home | Requests | 0× | 1× | `GET /assets/format-aUyhjrNV.js` | New request |

…and 157 more in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−18 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (±0% … +1%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−14% … +10%) | 22.3% |
| 🟢 | home | Main-thread CPU | −7% (−46 ms) (−9% … −5%) | 5.0% |
| 🟢 | home | Server CPU | −11% (−7 ms) (−14% … −8%) | 10.0% |
| ✅ | home | Requests in all | 84 → 70 (see the table above) | any change in every run |
| ✅ | filter | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | filter | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | filter | TTFB | +1% (±0 ms) (−14% … +16%) | 23.2% |
| ✅ | filter | Main-thread CPU | −2% (−16 ms) (−3% … −1%) | 5.0% |
| 🟢 | filter | Server CPU | −15% (−14 ms) (−17% … −12%) | 10.0% |
| ✅ | filter | Requests in all | 164 → 136 (see the table above) | any change in every run |
| ✅ | memo | LCP | +1% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | memo | CLS | ±0.000 (−0.001 … +0.001) | 0.020 |
| ✅ | memo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | memo | TTFB | −5% (±0 ms) (−10% … ±0%) | 14.1% |
| ✅ | memo | Main-thread CPU | −1% (−6 ms) (−2% … −1%) | 5.0% |
| 🟢 | memo | Server CPU | −9% (−3 ms) (−12% … −6%) | 10.0% |
| ✅ | memo | Requests in all | 137 → 109 (see the table above) | any change in every run |
| ❔ | home | Memory growth | +1.3 MB/loop (+0.6 … +1.6); base +6.0 MB/loop, PR +7.2 MB/loop, unclear (warns only, so it never blocks) | 0.9 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `602bf36fa68ef4ed70ba356548f0bf18dc744a3f` at merge base `602bf36`; PR: `aaceb1eaeaa5ce13c0810ce5d5ab0ea99e7fe938` at `aaceb1e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 39 s · raw samples: `result.json in the pairrun-results artifact`
</details>
