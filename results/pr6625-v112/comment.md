<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open home | Requests | 0× | 1× | `POST /memos.api.UserService/ListUserNotifications` | New request |
| ⚠️ | filter · filter by tag | Requests | 0× | 1× | `POST /memos.api.UserService/ListUserNotifications` | New request |
| ⚠️ | filter · search a word | Requests | 0× | 1× | `POST /memos.api.UserService/ListUserNotifications` | New request |
| ⚠️ | memo · open a memo | Requests | 0× | 1× | `POST /memos.api.UserService/ListUserNotifications` | New request |
| ⚠️ | memo · open another memo | Requests | 0× | 1× | `POST /memos.api.UserService/ListUserNotifications` | New request |
| ❔ | filter | Main-thread CPU | 828 ms | 874 ms | +3% (+25 ms) (+1% … +5%) | Inconclusive |
| ❔ | memo | LCP | 332 ms | 348 ms | +3% (+12 ms) (±0% … +6%) | Inconclusive |
| ❔ | memo | Main-thread CPU | 483 ms | 511 ms | +4% (+20 ms) (+3% … +5%) | Inconclusive |

ℹ️ LCP in "filter" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "filter" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "memo" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+28 ms) (±0% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+11 ms) (−1% … +6%) | 10.0% |
| ✅ | home | TTFB | −1% (±0 ms) (−10% … +7%) | 12.3% |
| ✅ | home | Main-thread CPU | +2% (+18 ms) (+1% … +5%) | 5.0% |
| ✅ | home | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Requests in all | 83 → 84 (see the table above) | any change in every run |
| ✅ | filter | LCP | +3% (+16 ms) (+1% … +5%) | 5.0% |
| ✅ | filter | CLS | ±0.000 (±0.000 … ±0.000) | 0.113 |
| ✅ | filter | FCP | +4% (+14 ms) (+2% … +8%) | 10.0% |
| ✅ | filter | TTFB | +4% (±0 ms) (−3% … +8%) | 14.7% |
| ✅ | filter | Server CPU | +3% (+4 ms) (+1% … +6%) | 10.0% |
| ✅ | filter | Requests in all | 162 → 164 (see the table above) | any change in every run |
| ✅ | memo | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | memo | FCP | +2% (+6 ms) (−1% … +6%) | 10.0% |
| ✅ | memo | TTFB | ±0% (±0 ms) (−10% … +13%) | 22.9% |
| ✅ | memo | Server CPU | ±0% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | memo | Requests in all | 133 → 135 (see the table above) | any change in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (−0.9 … +0.8); base +6.4 MB/loop, PR +6.4 MB/loop | 1.6 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `940bf964669aabfce20f3eb29c87a15b001804ee` at merge base `940bf96`; PR: `5209e935d00297f002c41fe04483c70e75432e04` at `5209e93`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
