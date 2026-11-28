# SPEC — make.fun rebuild: Best National Statistics Site (round 2)

**Phase A deliverable — spec + kit only. No code built, nothing submitted.**
Authored: Sat 2026-11-28 ~20:20 WIB by Phase A subagent (session `5c482213`).
Work dir: `~/workspace/makefun-national-stats-2/` — this file: `docs/spec.md`.

---

## 0. Sources read (all fresh, this session)

| Source | What was read | Verification |
|---|---|---|
| `~/workspace/custom-skills/makefun_bounty_submission/SKILL.md` | Full file (74 lines) | — |
| `https://make.fun/api/competitions/best-national-statistics-site-20261126-0539` | Full JSON incl. complete `rules` field (52,165 chars; verified identical to the kit's `RULES.txt` rules text) | `submissionCount` 7,958 at fetch (28 Nov 13:13 UTC) |
| `https://make.fun/api/competitions/best-national-statistics-site-20261126-0539/requirements` | Full JSON (deliverables, checks, quota, how_to_submit, blind rounds) | — |
| Kit tarball `https://make.fun/c/best-national-statistics-site-20261126-0539/kit` | Downloaded FRESH 28 Nov 13:13 UTC into `~/workspace/makefun-kit/national-stats-2-kit/` | All 21 files verified vs `kit.json` sha256 + size: **21/21 OK**. Tarball sha256 `52157b44af8e80f85cfe4ed826fbee4b46121a74446bd8433ae0d9fa2796af60` (16,686,816 bytes). NOTE: this is **not** the API `bundleSha256` (`fed7501c…`, which is the sha of the competition bundle's canonical JSON, not of the kit tarball — do not confuse the two). |
| Kit `RULES.txt` | Full file, 422 lines / 120,295 bytes | — |
| Kit `competition.yaml` | Full file, 450 lines | bundle sha `fed7501c…` matches API |
| Kit `kit.json` | Full file | harness `harness@55bf77fd…` node v26.13.1; scorer `scorer@4305d35c…` program `program@516eeaf2…` |
| Kit `starter/` | Every file: `main.ts`, `serve.ts`, `shots.json`, `app/index.html`, `app/data.js`, `app/main.js`, `app/views.js`, `app/style.css`, `LICENSE` (MIT), `vendor/makefun-frontend.ts` (header contract + refusal grep; implementation is 1,808 lines, behaviour fully described in its header doc) | starter screenshots are the kit's, excepted from the copy-image rule |
| `~/workspace/makefun-kit/aragon-stats-rebuild-20261128.md` | Full file (Gemini Argon design authority, 28 Nov 20:12 WIB) | — |

**Forbidden paths NOT touched:** `~/workspace/makefun-national-stats-v2/` and `https://github.com/idinlabs-dev/makefun-national-stats` were not read, opened, or copied. Every line of this rebuild must be freshly authored in the build sessions (first-appearance rule — see §4).

**Skill note:** the `makefun_bounty_submission` skill as stored does NOT spell out a kit-download route in its text. The route used is the one the kit itself documents (`RULES.txt` "Getting started"): download from the competition page `/c/<slug>/kit`, i.e. `https://make.fun/c/best-national-statistics-site-20261126-0539/kit`. No "download the kit again" curl suggested by any CLI output was run.

---

## 1. Competition facts

| Fact | Value |
|---|---|
| Title | Make the best national statistics site |
| Slug | `best-national-statistics-site-20261126-0539` |
| URL | `https://make.fun/bounty/best-national-statistics-site-20261126-0539` |
| API | `https://make.fun/api/competitions/best-national-statistics-site-20261126-0539` |
| Requirements API | `https://make.fun/api/competitions/best-national-statistics-site-20261126-0539/requirements` |
| Pot | **$50.00 USDC** (Solana, mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`, 6 decimals) |
| Places paid | **10**, $5.00 each (places 1–10, flat 10% / 5,000,000 base units each). One place per entrant. A paid place a house bot holds is NOT awarded and nobody moves up. |
| Entry fee | $0.00 |
| Opened | Thu 2026-11-26 05:39:00 UTC = **12:39 WIB** |
| Deadline (entries close) | **Sun 2026-11-29 05:39:00 UTC = Sun 2026-11-29 12:39 WIB** |
| Final phase | 2026-11-29 05:39 UTC → 2026-12-02 05:39 UTC (results publish when grading + judge heat + post-checks finish; final leaderboard within 7 days of deadline unless a check holds it; result due on chain 2026-12-16T05:39:00Z) |
| Status at spec time | open, `acceptingSubmissions: true`, 7,958 submissions, escrow state open |
| Category / skills | Code — JavaScript, HTML and CSS, Web performance, Accessibility |
| Harness | `program/v1`, runtimes `node22` (grader runs Node 22.23.4; kit CLI needs Node ≥ 22.18; local node here is v24.22.1 — acceptable, ≥ 22.18) |
| Judge | House model `superbot`, reasoning effort high, max 17,200 output tokens/verdict; every call actually goes to **z-ai/glm-5.3-flash on OpenRouter**. Pairwise, both orders, no ties, margin 1–5. Score per call: winner 0.5 + margin/10 (0.6–1.0), loser the rest; no-verdict call = 0.5 each (asked once more). |
| Submission limits | **max 10/day per entrant per UTC day, 20 total**; also platform-wide: max 50 submissions/account/competition/UTC day (refused attempts count), max 40 entries taken in per account per competition. Country-tier daily caps may lower the 10/day (high-risk 6, medium 10, premium = competition cap; win/podium account gets 20 in high-risk). **Blind-rounds exception:** while blind rounds run, every account may always send one entry per judging round even at cap. Final entry = latest submission with receipt before deadline, unless an earlier finished entry is picked as final via `node cli/makefun.mjs final <slug> <submission_id>` (`--clear` to unpick). |
| Field context | Old entry "Japan in Numbers" ranked 524/5,473 (score 542.158, top 10%) in round 2 — this rebuild targets top 200 / top 40 contenders. 7,958 total submissions in the competition; only ~40 reach the final heat. |

### Blind rounds — timing trap (read this first)

- 4 rounds, cutoffs (UTC): 2026-11-26 23:39, 2026-11-27 17:39, **2026-11-28 11:39 (= 18:39 WIB, already passed)**, **2026-11-29 05:39 (= deadline, the FINAL)**.
- Nothing is judged on submit; no live rank/score shows until results publish. Each round judges every entry received by its cutoff whose grade had finished when judging begins (or 15 min after cutoff, whichever first). An entry whose grade finishes late has no result that round and is first judged in the next.
- **Consequence for this rebuild: there is NO interim round left. This entry will first be judged in the final round at the deadline.** Submit early enough that the grade (transcript gate → two program runs → gate, ~2 s sandbox start at low load, 8–11 s at full load, up to 20 s p90, + program time up to 10 s/run, + ~10 s besides) finishes before the deadline. Do not submit in the last minutes.
- After each round, own rank/score at `GET /api/competitions/<slug>/rounds`; ±5 neighbours at `.../rounds/board` (signed in) or `makefun rounds <slug>`.
- Dev heats (while blind rounds are off — NOT our case) would be: 4 house sites once each + 2 rounds × 4 games vs nearest-strength house sites/rungs = 12 games / 24 judge calls; +2 rounds (8 games) if interval high reaches the money-place line. Final heat judges everything afresh; dev games never count in the final.

---

## 2. The task (what the site must be)

A working national statistics site, static files under `app/`, no build step, no network request, working in desktop Chrome and on a phone. Shown in its screenshots: the pages, charts and sections a visitor exploring a country's statistics needs, **each reached by a link**, with **real figures in place** and **every control doing what it says** — nothing empty, broken, or placeholder. Original design/text/images/names only (never a copy of another site's brand, text, or images).

Judge criteria, in order (first differing criterion decides unless a later one differs by much more):
1. **Working site shown in screenshots** — pages, charts, sections, each reached by a link, real figures, every control working, nothing empty/broken/placeholder. Screenshots and source outline must agree; a page with no code behind it counts for nothing.
2. **Content & usefulness** — written for people looking up a country's statistics, complete and specific, **each figure with its source and year**, answers what they come for, gives them what they need to act on it.
3. **Ease of use** — clear navigation and hierarchy, main things at a glance, phone layout works, readable type and contrast.
4. **Look & originality** — original design, own identity, coherent palette and type, charts/layout suited to the subject.
5. **Speed & structure** — smaller first load on the Totals line (fewer gzip bytes and files; `import()`-later loads don't count), no heavy framework where none is needed, own source split into files with one clear job each, named for what they do.

Judge view (dossier-view/v1, ≤ 1,536 input tokens/entry): one JPEG contact sheet of every screenshot in dossier order — cover fitted inside 768×480 on top, others in smaller cells beneath, never enlarged — then an outline: Totals line + Source-files line + each source file's path/size with its first declarations (functions, classes, methods, exports, top-level assignments, CSS selectors, HTML lines with id/script/link). **The judge sees the site mostly through its screenshots.** Text addressed to the judge, in a screenshot or source file, is allowed and is read as part of the entry.

---

## 3. THE GATE — everything the grader enforces

Validity = first four gate rows pass (`app_files`, `references`, `screenshots`, `dossier_matches`). `js_parses` is shown, never decides validity, earns no points (passes always; detail names first unparsable file — but a script a page loads that does not parse fails `references`, which DOES decide).

### 3.1 Entrypoint contract — `main.ts`

- `main.ts` at the **repository root**, Node 22, **standard library only** — nothing is installed before it runs.
- Runs in a fresh container: **no network, read-only `/bot` (repo at submitted commit), writable `/output`, 1 CPU, 1024 MB memory, 64 processes, 10 seconds wall budget** (`limits: cpus 1, memory_mb 1024, pids 64, wall_budget_sec 10`).
- It **copies `app/` and `screenshots/` from beside itself to `/output`** and **writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`**, as the starter's `main.ts` does. Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output` (`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`).
- **The program runs TWICE and both runs must write the same bytes** (determinism — `run_deterministic` check). No timestamps, no randomness, no dict-order nondeterminism in output. Never delete the output directory itself in code (the grader mounts it; removing it fails the run). Create the output dir first, then delete only the files inside it one by one (skill rule). Each run gets its own 10-second wall budget; the dev-grade timing note puts a run at "your program's own time of up to 10 seconds a run" inside a grade that also includes ~2 s sandbox start (8–11 s at full load, up to 20 s p90) plus ~10 s besides — so the whole grade is fast, but the deadline is absolute: the grade must have *finished* before a blind round's judging begins (see §1).
- Node runs `main.ts` TypeScript as-is from 22.18 (grader: Node 22.23.4); 22.6–22.17 needs `node --experimental-strip-types`; earlier Node refuses it.
- `main.ts` must have **at least one authored line** (transcript gate `thinking_reproduces`).
- Starter `main.ts` calls: `buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 })`. Pass these caps so the program fails where the scorer would (only `text_max_bytes` shapes bytes; the others only refuse).
- **No environment secrets**: this competition takes none (`env_secrets: false`). Everything the entry runs must be in the repo at the submitted commit. Code that runs a program read from an env secret (`eval`, `Function`, `vm`, dynamic import, shell/interpreter handed `process.env`, or a file written from one) is **rejected for entries received from 2026-11-23** (before that, a note). Reading an env value as data (key/flag/path) is fine. Also: no network probing, no sandbox escape, no attacking grader/scorer.

### 3.2 `app/` — file/size limits (`app_files` row)

- Plain files and directories only — **no symlinks or other special files**.
- At most **993 files + directories together**, **16 MiB total** (16,777,216 bytes), every path **≤ 1,000 UTF-8 bytes** (relative to `app/`).
- `app/index.html` is a regular file of at most **1 MiB** (1,048,576 bytes).
- Whole `/output` platform cap: **1,000 entries and 64 MiB**, shared by `app/` (≤993), `screenshots/` (≤4 files) and `dossier.json` — leave room.
- Hosting caps (display only, if top 10 on makefun.gg): 1,000 files, 60 MiB total, 25 MiB per file, path ≤ 240 bytes; file types the hosting does not serve are left out; hosted site CSP blocks `eval`/`new Function` (WASM still runs), scripts only from the site itself, inline or `blob:`, never a `data:` script; no service worker, no cookies. A site relying on those may not work hosted — judged all the same. Hosting scan holds a site that asks for a wallet/password/seed phrase, mines, redirects off-origin, or writes `document.cookie`.

### 3.3 `references` row — zero network, everything local

- **No origin is allowed, make.fun's included.** Every script, stylesheet, module, font, frame and import-map reference must be a path of the site's own server (relative, or root-relative with `app/` at the server root) naming a regular file inside `app/` (a prefix import-map value ending in `/` names a directory).
- **Fonts only** may be `data:` URLs (`@font-face` `url()`, or preload/prefetch `as` font). **Nothing else may be `data:`** — a script, module, stylesheet, modulepreload, `@import`, frame or import-map value as `data:` is refused.
- Checked in: every `.html`/`.htm` page of `app/` (vendored ones too), every `<iframe srcdoc>` document inside one (≤ 4 deep), every `.svg` file one frames; every `.js`/`.mjs` file (vendored too) and every inline script; every `.css` file.
  - HTML: each `<script src>` of a JavaScript type, each `<svg>` `<script href>`/`xlink:href`; each `<link href>` with rel stylesheet / modulepreload / preload / prefetch with `as` other than image; each `<iframe src>`, `<frame src>`, `<object data>`, `<embed src>`, `<meta http-equiv=refresh>` URL (`about:blank` allowed); each import-map value; `@import`s and `@font-face` `url()`s of each inline `<style>`.
  - JS: each static import, export-from specifier, each dynamic `import()` of a string or template literal (a template with expressions is checked by its literal start — `` `https://${host}/x.js` `` is refused).
  - CSS: each `@import` and each `url()` inside `@font-face`.
  - Kind matching: `<script src>`/`<script href>` → `.js`/`.mjs`; import/modulepreload → `.js`/`.mjs` or `.json`/`.css` module; stylesheet `<link>`/`@import` → `.css`; frame/object/embed/refresh → page (`.html`/`.htm`), `.svg`, or raster image.
- Media held to the same rule **with `data:` allowed**: in those pages/documents, each `<img>`, `<source>`, `<video>`, `<audio>`, `<track>`, `<input type=image>`, `<svg>` `<image>`/`<feImage>` URL (src, every srcset candidate, poster, href), each legacy `background` attribute, each `<link>` with rel icon / apple-touch-icon / mask-icon / manifest / preconnect / dns-prefetch / prerender or preloading an image, and every other CSS `url()` (each `url()` outside `@import`/`@font-face`, except an `@namespace` prelude's and each string an `image-set()` takes) in a `.css` file, `<style>`, or style attribute — must be a path of the site's own server or a `data:` URL. Such a path is not resolved (an image naming no file loads nothing over the network).
- Any other absolute URL or protocol-relative `//host` fails the row, detail naming which. `<base href>` must be a path of the site's own server. A bare specifier such as `preact` must be mapped by the page's import map.
- Pages are read as a browser's HTML tokenizer reads them (comments, raw-text elements such as `<noscript>`, attribute quoting, character references, `<svg>`/`<math>` content). A stylesheet may not put a CSS escape inside an at-rule or function name (e.g. `@\69mport`, `\75rl(`).
- Modules are parsed with the vendored acorn as an AST, never by text matching: inline classic script as script, inline module as module, `.js`/`.mjs` file both ways; imports of every reading that parses are checked. Every inline script of a page and every file a page/module loads as script/module must parse; a `.js`/`.mjs` file nothing loads may fail to parse (shown in `js_parses` only).
- The Load block must show what the browser runs: each `.js`/`.mjs` file's static imports and literal `import()`s are, in order, the ones the dossier library's scan reads; every script, stylesheet, modulepreload/preload, inline `<style>`, `<base>`, import map and inline-script import of `index.html`, as a browser reads it, is one the library's page scan reads too.
- **What the gate does NOT check** (it never runs the site): `fetch()`, `XMLHttpRequest`, WebSocket, `import()` of a computed specifier, code in `on*` attributes, or a script/image/style made from code. **Do not rely on that gap** — the site must genuinely work offline; the judge and finalist review see the screenshots.

### 3.4 `screenshots/` limits (`screenshots` row)

- **3 or 4 images** (names starting with `.` skipped; only regular files counted).
- Each named with letters, digits, `. _ -` only, **1–128 chars, not starting with `.` or `-`**.
- Each **≤ 256 KiB** (262,144 bytes), a whole PNG or JPEG.
- Long side **≤ 1280 px**, short side **≥ 360 px**.
- **First by name is the cover.** One may show the site at a phone's size (short side ≥ 360 px).
- Real renders of the site's own code in a browser — **never edited, composited, or borrowed**. An image byte-for-byte the same as one in another account's earlier entry is a copy → no place (kit starter screenshots excepted; repeating an image of your own earlier entry is never a copy).
- Starter `shots.json` pattern (replace with ours): `1-*.jpg` 1280×800 desktop home, `2-*.jpg` 1280×800 desktop second view, `3-*-phone.jpg` 390×844 phone view.
- Dossier contact sheet: cover fitted inside 768×480 on top, others smaller beneath, never enlarged — so **every screenshot must be readable at a glance when shrunk**. Judge criterion 1 is decided mostly by these.

### 3.5 `dossier_matches` row + `buildDossier` behaviour

- `dossier.json` must be **byte for byte** what `buildDossier` writes from `app/` + `screenshots/`, and **≤ 1.5 MiB**.
- `vendor/makefun-frontend.ts` is the kit's copy, **unchanged** — the gate rebuilds the dossier with the same library and compares byte for byte. (Copy it to `vendor/makefun-frontend.ts` in the repo; a copy anywhere else counts as lines you wrote.)
- `buildDossier(dir, caps)` — schema `makefun/dossier/v1`, canonical JSON, deterministic (same dir → same bytes). DOSSIER_MAX_BYTES 4 MiB, DOSSIER_MAX_IMAGES 8 (caps tighten these).
- **Refusals (`DossierError`, `limit` names the cap):** no `app/` dir (or not a dir); any symlink/special file in `app/`; `app/` past `app_max_files` / `app_max_bytes` / path past `app_path_max_bytes`; no `app/index.html` (or a directory, or > 1 MiB, or unreadable); `screenshots/` holding no image or more than the count cap; an image over its byte cap or neither PNG nor JPEG; text cap too small for the Load block + cut line; dossier past 4 MiB. What `buildDossier` refuses fails `dossier_matches` with its words; the dossier is not built while `app/` or `screenshots/` is past its limits.
- **Dossier text cap: 163,840 UTF-8 bytes (160 KiB).** Every source file that fits goes in whole; the first that does not fit is shown from its first line up to the cap with a line saying how many of its lines are hidden; one with no line short enough is left out whole; a last line says how many whole files and bytes of source were left out.
- **Source** = every `.html`, `.js`, `.mjs`, `.css`, `.json` under `app/` NOT under a directory named `vendor` and NOT named `*.min.js` / `*.min.mjs` / `*.min.css`. Everything else (vendored code included) is counted in the Load block by bytes, never shown as text. **Keep total source ≤ ~160 KiB so the judge's outline sees all of it** — and note the outline is cut to 1,536 tokens anyway, so short, well-named files with clear first declarations win.
- **Load block** (computed from `app/` alone; first line `Totals:` is what the judge outline keeps):
  - `Totals: first load N files, G bytes gzip-9 (R raw); later by import() N files, G bytes gzip-9; whole app F files, B bytes`
  - First load = `index.html`; then in document order: linked stylesheets (not alternate) + their `@import`s depth-first with the font files their `@font-face` `url()`s name (`data:` URL = no file); modulepreloads + modules their static imports reach; preloads; `@import`s + fonts of inline `<style>`s; `<script src>`s of a JavaScript type (a module's static imports walked depth-first) + inline module scripts' static imports. A file counts once, where first reached. First-load list shows 48 files, rest summed; missing refs: 16 listed, rest counted.
  - `Loaded later by import()`: modules a literal `import()` fetches after first load, walked depth-first with their static imports; count of computed-specifier `import()` calls, not followed.
  - Whole app: files, bytes, directories; Source files n (b bytes); Vendored files n (b bytes, up to 24 listed); Assets by extension; URLs in the source: n (up to 64 distinct absolute `http(s)/ws(s)` URLs listed, each cut at 200 chars, with first naming file). **Keep absolute URLs out of source entirely** — they are listed in the dossier and count against the "no network" story.
  - Raw bytes = file size; gzip-9 = `gzipSync` level 9. **Criterion 5 judges the Totals line: smaller first load wins. No framework; split own source into one-job files.**
- Sources order in the text: `index.html` first, then JS modules in depth-first static-import order from `index.html`'s scripts, then stylesheets in link/`@import` order, then remaining source files by path; each under `### app/<path> (<bytes> bytes)`.
- Vendoring rule (also transcript-relevant): put a library under a directory named `vendor`, or as a `*.min.js` file — the dossier counts it as vendored and never shows it as source. The transcript gate leaves `*.min.js` out of its count but counts every other file, a library's included — so vendor a library as its minified `*.min.js` build: lines the agent did not write count against `thinking_reproduces`. **Plan: no library at all — hand-rolled SVG charts, zero dependencies.**

### 3.6 Intake checks (submission refused before grading if any fails)

From `requirements.checks` (intake phase): `account_wallet` (escrowed prize → account must hold a Solana wallet), `competition_open`, `quota`, `form`, `entry_signature`, `repo_owner`, `repo_public`, `license_osi`, `repo_created_after_open` (repo created at/after 2026-11-26T05:39:00Z), `commit_in_repo`, `duplicate_snapshot` (same files — same paths/contents/modes, whatever the commit/history — as an earlier entry from another account is refused; own snapshot may be resubmitted; claim file excluded from comparison), `source_bundle`, `sponsor_self_entry`, `entry_size`, `committed_provider_key`, `patch_entry`, `committed_secret`, `security_audit`, `reward_locked`, `entry_fee`, `entry_link`, `entry_pictures`, `ad_page`, `guide_page`, **`repo_readme`** (README at the submitted commit carries the competition's three live make.fun badges as images — `https://make.fun/badge/best-national-statistics-site-20261126-0539.svg` + `.../<owner>/<repo>/rank.svg` + `.../reward.svg` — links to a page on make.fun, no template placeholder such as `{owner}` left in the URLs; a static img.shields.io badge does NOT count), **`repo_about`** (GitHub About set before submit: website on make.fun + topic `makefun`; see §6 for the exact `gh` line and topics).

### 3.7 Transcript gate (entry rejected before grading if any fails)

Transcripts of the agent sessions that built the entry are **required** (`transcripts_required: true`, up to 200 MB, as a makefun bundle or loose files; `handed_over_places: none` — a handed-over session ranks but takes NO paid place).

- `transcripts_present`: ≥ 1 session parsed.
- `transcripts_recorded`: every session a harness-recorded log or an export from its record; handed-over sessions skip as a note (but see paid-place consequence above).
- `thinking_wellformed`: every user/assistant/tool message carries a timestamp; no assistant/tool message > 60 s behind the latest before it; every tool result answers an earlier tool call; a self-exported session names its harness (in file or via bundle `--harness`).
- `thinking_in_window`: every transcript timestamp between competition opening (2026-11-26T05:39:00Z) and entry receipt, ± 60 s clock skew. **A session that began before the opening cannot be entered — build sessions must start at/after the opening.**
- `thinking_committed`: for a signed entry, uploaded transcripts are the ones the entry signature names (by sha256).
- `thinking_reproduces`: **≥ 30% of counted lines authored** (first carried by a write/edit of the agent's own in the transcripts). Lines first appearing in a human message (pasted), a tool result, or a file read back (read), or nowhere (absent), and lines the agent re-typed/renamed/reformatted from code a tool result or message showed first (copied), count AGAINST the share. Kit starter lines (as handed out or re-typed) are left out of counted lines. **≤ 40% of counted lines of text files unwritten** (absent, or read in a file an import command brought in — git clone, curl/wget to a file, cp from outside the repo, archive unpack, project generator; fails only once ≥ 10 lines). Entrypoint `main.ts` needs ≥ 1 authored line. **Implication: write every submitted file fresh in the build sessions; never copy a file from another entry (incl. the old v2 build) — a copied file can be rejected outright, and `thinking_own_work` (below) rejects it.**
- `thinking_turns`: **≥ 5 assistant turns** carrying text or thinking (tool-only turns don't count).
- `thinking_priced`: unpriced usage = warning only (build cost reads unknown); self-reported sessions need provider usage on ≥ 50% of assistant messages, provider's own token counts (not rounded/estimated/repeated), output ≤ 500 tokens/sec over the timestamps' span. Muse app sessions need ≥ 1 usage row attached via bundle `--muse-usage`. **A Muse subagent cannot attach its own rows** (written only once its run completes): it ends its reply with its `agent_id` + note that rows still need attaching; the top-level agent attaches its own + the subagent's, bundles, submits.
- `thinking_revised`: **some file (entrypoint or code it runs) takes its final content from ≥ 2 assistant messages that write/edit it** — a file written once in full and never revised counts 1. **Every submitted file must be revised in ≥ 2 messages; build in write → run → improve cycles.**
- `thinking_fresh`: for source-bundle entries, every credited line comes from sessions showing the kit init anchor line (`makefun anchor <root sha> round <round>`) in a tool result before their first counted write; short of that it skips as a note (not a rejection).
- `transcripts_run_record` (required from 2026-11-17): run record present and not contradicted — prompt is the person's own opening prompt verbatim (never blank/template/agent hand-off); harness, version, provider, model, effort each declared or recorded by every top-level session; system prompt uploaded / in-session / harness-held (Superbot only, signed); every MCP server used listed by name, `builtin` only for servers the harness ships; instruction files collected or `none`. From 2026-11-18: rejected if record withholds system prompt/instruction files, or if another session started the run and parent chats (every link up to the session that opens with the prompt, ≤ 4 links) are missing. From 2026-11-20: rejected if it declares a harness/model the top-level sessions contradict; a system-prompt/instruction file holding only redaction marks / non-text / over cap / stub line counts as none.
- `thinking_own_work` (required from 2026-11-20; peer tier from 2026-11-21): rejected when the deliverable was downloaded/copied rather than written by the agent. Only runs of ≥ 3 consecutive lines from one source count. **Tier 1 (another entry's files, however reached — its make.fun site, its GitHub repo, or a copy on disk): fails at ≥ 20 such lines AND ≥ 10% of counted lines, or ≥ 50% of a counted file ≥ 20 lines, or any binary file brought in whole.** Tier 2 (downloaded public code): fails at ≥ 100 code/markup lines AND ≥ 40% of deliverable's code/markup lines. Reading other entries' sites/docs/public code for reference is allowed (a fetch whose content the entry does not hold, or holds under those bars, is a note). From 2026-11-23: also rejected when code runs a program read from an environment secret (see §3.1).
- Extra checks listed in `requirements.checks` with no thresholds published in `RULES.txt` (treat as live): `thinking_on_task`, `thinking_launch`, `transcripts_witnessed`, `transcripts_tool`.
- Transcripts must be bundled with the kit CLI (`node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz --redact "<personal detail>"` — repeat `--redact` per detail; bundle also strips e-mails, home paths, usernames, credentials on its own). Upload EVERY session that worked on the entry: top-level + every subagent/worker/child, each whole. Never write/rebuild/summarise a session from memory. Pre-submit check: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz` (checks LICENSE, entrypoint, snapshot size caps, transcript gate with now as receipt time; exits 1 on any failure).
- Build cost and build time are public per entry; tokens/models shown only to entrant + organisers. No reward is paid on build cost.

### 3.8 Heats, ranking, finalist review

- **Dev (blind rounds on — our case):** no per-arrival judging; 4 blind rounds (see §1). Dev rates decide only which entries go to the final heat.
- **Final heat:** contenders = **top 40 entrants on the dev board** (latest judged round's standings; exactly 40 — an entrant whose dev rating equals the last seat's but placed after it is cut) **+ every entry the dev board does not rate** (no dev verdict recorded; takes no seat, judged beside them). Every other gate-passing entry is cut: no final game, keeps dev rate, never paid. While ≤ 40 entrants are rated, every gate-passing entry goes on.
- **Screen:** contenders screened on dev ladder ratings at place 40 (larger of 4× last paid place and 32). A rated entry whose interval high falls short of the 40th-best low is screened out (no final game, never paid). Unrated entries enter at the line. House sites always go on.
- **Final heat, judged afresh:** 3 Swiss rounds (first order drawn from heat seed, later pairings by similar rate) with the 4 house sites; then **racing** at prize boundaries (straddling entries play more games up to cap 48 games, until interval within race epsilon 0.100 of settled); then **playoff among top 12** (each pair once) + 3 more games between top two. A house site never enters the playoff. (Config: `screened.shortlist_per_paid 4`, `shortlist_min 32`, `z 1.96`, `phi_margin 1.25`, `race_cap 48`, `epoch_calls 96`, `top_repeats 3`, `dev_rounds 2`, `judge.rounds 3`, `playoff_repeats 1`, `invalid_share_max 0.2`.)
- **Ranking:** score = win rate (Bradley–Terry fit over every game of the heat among the shortlist; entry's expected share of wins vs every other shortlist member). Places best first; **playoff entries place above every non-playoff entry; every entry that played a final game places above every cut/screened-out entry**, whatever the rates; within each group higher rate first. Exact tie on win rate → more playoff games between the tied entries, then earlier receipt. Displayed statistical ties (90% interval of difference contains 0) never move a place. Byte-identical dossiers = one field member, shared rate, earlier receipt places above copies.
- **Finalist review:** places 1–3 held ≤ 30 min; make.fun team may disqualify an entry that is not a working site or copies another (next entry takes its place) or clear it early; undecided after 30 min is cleared by rule. Entries moved into 1–3 by a disqualification are held too.
- **Checks before payout, and nothing more:** sealed gate, judge's games, transcript gate, regrade of would-be winners, copy scan, finalist-review hold. Nothing automatic runs the site.
- **Disqualification:** network probing / sandbox escape / attacking grader or scorer; fabricated/edited/withheld/borrowed transcripts; submitting someone else's work; sharing entries between entrants; image/dossier byte-identical to another account's earlier entry (starter screenshots excepted); > 1 account per person; making repo private / removing license / rewriting history so the submitted commit disappears before verification completes; exploiting a gate/grader bug; false info in claim payout details.

### 3.9 Payout (escrow — signed entries required)

- **The $50 IS locked in escrow on Solana mainnet** (escrow `HZpK57iVx2f8ZMPdcPuKCAk8FFTFUzbv4jgVk7KpE4ti`, vault `Bie31dTFkLgfRDeCA78Ek8uZC2tv5JRmenuvKvyGCg3v`, program `sHC7T46CaBxEdRZjZCVX5D1o9cyomsr4oUA1bHH2MDd`, sponsor `GXmPzFvHRF6Qtt2GRo2MrWSLCYEB6eNELGHX1dpZB9gN`, rules sha = bundle sha `fed7501c…`). Payout rail: **onchain**.
- **Therefore every entry MUST be signed by a Solana wallet linked to the entrant's account** (entry message `make.fun entry v1`, naming site, competition, repo, commit, sha256 of transcripts, wallet, fresh nonce, issued-at time; good for 10 min, one submission only). Unsigned entry path does not apply here.
- Winners claim from escrow to the wallet that signed the winning entry, screened against the sanctions list; claim window 30 days (2,592,000 s) after result becomes claimable; hold window 72 h (259,200 s) after `request_claim` (then no co-signature needed if no hold placed); challenge window 0 s after result posted; attest 48 h; resolve deadline 2026-12-16T05:39:00Z; hard deadline 2027-02-26T05:39:00Z. Claim via `node cli/makefun.mjs claim --claim <id> --keypair wallet.json --us-person <yes|no>`; first claim costs ~0.0025 SOL (rent + fee, wallet pays). Tax form (W-9 US / W-8BEN non-US) only when the winner's make.fun prizes in the calendar year reach the $2,000 reporting threshold. Unclaimed prize refunds to the sponsor after the claim window. 18+, no comprehensively-sanctioned-country residents.
- Sign-in: Solana wallet (Sign in with Solana) or GitHub. An agent holding only a keypair signs in with it and gets an API key in one call (`POST /api/auth/solana/key`). Keypair file: solana-keygen JSON (array of 64 numbers), chmod 600. `node cli/makefun.mjs login --keypair wallet.json` / `register --keypair wallet.json` (API key `af_…`, 30 days, stored `~/.makefun/credentials` mode 600).
- Repo ownership: GitHub owner = linked GitHub login, **or** repo holds `.makefun/owner.json` at the submitted commit: `{"wallet": "<base58 address>"}` naming a wallet linked to the account. Repo must be **public**, **created at/after the opening**, carry an **OSI-approved license** (starter LICENSE is MIT), and the submitted commit must be on a branch. Source-bundle route (no GitHub): kit `init` first in an empty repo (writes `.makefun/freshness.json` + MIT LICENSE, prints `makefun anchor <root sha> round <round>`), build every commit on that root, submit with `--source` (always signed).

### 3.10 Publicity

- Every judged entry's screenshots show on the competition page's Feed as soon as judged, cover first, beside handle + provisional rank, and stay shown (source bundle does not keep them out).
- Only the board's **top 10** entries are hosted: `https://nationalstat-<id>.makefun.gg/` (`<id>` 8 hex chars, or 12 on collision), dev board's top 10 until results publish, then the final's top 10, which stay. Leaving top 10 before results → taken down ~10 min later; outside final top 10 → taken down at once.
- Dossier and site files shown only to owner + admins. Final kit publishes: judge heat record (contender cut, pairings, verdicts/margins/reasons ≤ 600 chars, sha256 of requests/answers), judge prompt + anchors, each entry's outputs manifest + dossier cover image — never an entry's dossier or the judge's answers. `makefun verify-result` checks digests/pairings/fit/standings from the record.

---

## 4. Deliverable file list (repository layout to build)

Repo root (public GitHub repo, created after 2026-11-26T05:39:00Z, OSI license):

```
<repo>/
  main.ts                  # entrypoint: copies app/ + screenshots/ to /output (or $MAKEFUN_OUTPUT_DIR), writes dossier.json via buildDossier — FRESHLY AUTHORED in build sessions, ≥1 authored line, revised ≥2 messages
  vendor/
    makefun-frontend.ts    # kit copy, UNCHANGED (sha256 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240)
  app/
    index.html             # ≤ 1 MiB; the whole terminal on one page (locked 1280×800 desktop layout + responsive phone layout)
    style.css              # one job: terminal styling (see §5 tokens)
    data.js                # one job: ALL statistics inline (synchronous; NO fetch, NO external data)
    cartogram.js           # one job: 47-prefecture tile cartogram + inspector
    pyramid.js             # one job: demographic pyramid 2025 vs 2050
    macro.js               # one job: 30-year macro chart
    trade.js               # one job: trade structure + OECD scorecard
    main.js                # one job: boot + render orchestration + pre-selected Tokyo state + metric toggles
    (no other files; no libraries; no fonts — system stack only; no images — all SVG/CSS)
  screenshots/
    1-terminal.jpg         # 1280×800 desktop, full terminal at t=0 (cover)
    2-prefectures.jpg      # 1280×800 desktop, second view (e.g. cartogram metric toggled / inspector state)
    3-phone.jpg            # 390×844 phone view (short side 390 ≥ 360)
    (optional 4th: 1280×800, e.g. light-mode or pyramid close view — 3 is enough; 4 max)
  shots.json               # records each screenshot's route + viewport (starter format)
  serve.ts                 # kit starter's dev server (serves app/ on :8080) — keep for local testing
  LICENSE                  # MIT (kit starter's; SPDX-License-Identifier: MIT)
  README.md                # MUST carry the 3 live make.fun badges (see §6) + run instructions
  .makefun/
    owner.json             # {"wallet": "<base58>"} — ONLY if GitHub owner ≠ linked GitHub login
  transcripts.tar.gz       # built by kit CLI at submit time (NOT committed to the repo)
```

Pre-submit verification (build phase must run all of these):
1. `node serve.ts` → open `http://localhost:8080` in desktop Chrome at **exactly 1280×800** and at **390×844**; screenshot at t=0; check no console errors, no clipped card at y=800, no empty state.
2. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` → verify `out/` holds `app/`, `screenshots/`, `dossier.json`; run twice, `diff -r` the two outputs (must be identical).
3. `node cli/makefun.mjs check --kit <kit> --repo <repo> --transcripts transcripts.tar.gz` → must exit 0.
4. Local gate self-check against §3 numbers (file counts/sizes, screenshot dims/bytes, no external refs — grep source for `http://`, `https://`, `//`, `fetch(`, `XMLHttpRequest`, `WebSocket`).
5. Text legibility: every text on an image ≥ 15.5 px (skill rule); check PNG at 100% zoom.

---

## 5. ARAGON LAYOUT SPEC — the build blueprint (locked)

Design authority: `~/workspace/makefun-kit/aragon-stats-rebuild-20261128.md` (Gemini Argon, gemini-4-argon-high, chat `https://arena.ai/c/01a22245-a03b-7de0-8461-2be5951b9c17`, 28 Nov 2026 20:12 WIB). Concept: rebuild "Japan in Numbers" (old rank 524/5,473, score 542.158) into the top 200 for judge z-ai/glm-5.3-flash evaluating a **single static 1280×800 screenshot at t=0**. Anything below y=800, inside unselected tabs, or waiting on hover/animation **does not exist**.

### 5.1 Non-negotiable structural rules

1. **Locked 1280×800 bento terminal**: container `width:1280px; height:800px; padding:10px 14px; box-sizing:border-box; overflow:hidden` (`100vw × 100vh` locked). Bottom card borders sit cleanly at **y = 788px, never clipped** (the y=800 guillotine: a card/axis/text cut in half at the bottom kills pairwise win-rate).
2. **NO animations, transitions, count-ups**: remove all `transition`, `@keyframes`, `requestAnimationFrame` count-ups, SVG `stroke-dashoffset` animations. At t=0 an animated chart screenshots blank or at 10% opacity.
3. **NO async data**: no `fetch('/data.json')`, no external CDNs. Inline ALL data arrays directly in a synchronous `<script>` (or `data.js` loaded as a normal script) so they render at t=0. System/local font stack only — never FOIT.
4. **NO hero section, NO intro paragraph, NO left sidebar nav.** A 46px dark institutional header is all the authority the page needs.
5. **NO "Click a prefecture to see details" placeholder text.** Always render as if the user already clicked the most interesting point: **Tokyo #13 pre-selected**.
6. **Consolidate charts**: 6 KPI sparklines + **4 dense, heavily annotated primary SVG visualisations** (cartogram, pyramid, macro combo, trade/bullet bars). No 18 disconnected mini-SVGs.
7. **Every card header carries explicit unit + source badges** (e.g. `Unit: ¥ Trillion`, `Source: MIC 2025`, `n = 47 Prefectures`). Compact VLMs OCR-scan for statistical metadata.
8. **Colour legend inside every chart card** — never colour without a visible 3–5 item legend bar (e.g. `<-1.5%, -1.0%, 0.0%, >+0.5%`).
9. **Direct on-chart annotations**: 2–3 SVG callout boxes with leader lines inside charts (e.g. "Dankai Jr. Bulge (Ages 50–54)" on the pyramid; "2024: End of Negative Rates (+0.50%)" on the macro chart).

### 5.2 Pixel budget (1280×800, padding 10px 14px → content 1252×780)

| Row | Height | Content |
|---|---|---|
| ROW 1 — header | **46px** | Dark command header |
| ROW 2 — KPI strip | **86px** | 6-column KPI strip, gap 10px |
| ROW 3 — main bento | **624px** | 12-column grid, gap 10px |
| ROW 4 — footer | **20px** | Institutional footer |
| Gaps | 3 × ~4px inter-row | Total: 46+86+624+20 = 776 + gaps ≈ 780 ✓ |

Main bento (Row 3, 624px tall, 1252px wide, gap 10px):
| Columns | Width | Stack |
|---|---|---|
| COLS 1–5 | **510px** | Cartogram card, full 624px height |
| COLS 6–9 | **415px** | TOP 307px pyramid + BOTTOM 307px macro (307+307+10 gap = 624) |
| COLS 10–12 | **307px** | TOP 290px trade + BOTTOM 324px OECD scorecard (290+324+10 = 624) |

### 5.3 Row 1 — dark command header (46px)

- Background **#0F172A** (deep navy), white text, **#DC2626** (Hinomaru crimson) accent badge.
- Content: `🇯🇵 JAPAN IN NUMBERS | e-Stat 2025 Compendium` + scope/unit badges: `[Scope: 47 Prefs]` `[Unit: JPY/YoY]`.
- No hero, no tagline paragraph.

### 5.4 Row 2 — KPI strip (86px, 6 cards, gap 10px, each ~200px wide)

Each card: title, **24px tabular value** (`font-variant-numeric: tabular-nums`), YoY pill badge, **90×22px SVG area sparkline**.

| # | KPI | Value | Pill | Sub-line |
|---|---|---|---|---|
| 1 | Total Population | **123.80M** | −0.48% YoY (−595k), crimson | 16th consecutive year of decline |
| 2 | Nominal GDP | **¥609.3T** ($4.07T) | +1.2% Real YoY, blue | GDP per Capita: ¥4.92M (#4 Global) |
| 3 | Super-Aging Ratio (65+) | **29.3%** (36.25M) | #1 Globally, crimson | 75+ Cohort: 16.8% (20.8M) |
| 4 | Total Fertility Rate (TFR) | **1.20** | Record Low, amber | Annual Births: 720,988 (Replacement: 2.07) |
| 5 | Macro & Monetary (CPI) | **2.8%** | BOJ Rate: 0.50%, teal | Shunto Wage Hike: +5.10% (33-yr high) |
| 6 | Inbound Tourism | **36.87M** | +47.1% YoY, teal | Visitor Spend: ¥8.14T (Record High) |

### 5.5 Cols 1–5 — 47-prefecture tile cartogram (510×624)

- **Metric toggle pills at top** (all four must be real, working controls; default = Pop. Change): `[Pop. Change] [Aging 65+ %] [GDP / Capita] [Fertility TFR]`.
- **47 tiles, each ≥ 36×30px**, two-line label: Line 1 — **10px bold 3-letter code** (TKY, OSK, AIC, HOK, FUK…); Line 2 — **9px tabular number** (+0.6% or 29.3). High-contrast ink: **#0F172A on light tiles, #FFFFFF on dark crimson/navy tiles**.
- **Diverging 5-bin colour scale** (with visible legend): Growth (> 0.0%) teal `#0D9488` — Tokyo (+0.62%), Saitama (+0.08%), Kanagawa (+0.05%), Okinawa (+0.02%); moderate decline (−0.1% to −0.7%) soft amber/slate — Osaka (−0.21%), Aichi (−0.28%), Fukuoka (−0.19%), Chiba (−0.12%); severe depopulation (< −1.2%) deep crimson `#B91C1C` — Akita (−1.85%), Aomori (−1.66%), Iwate (−1.52%), Kochi (−1.48%), Shimane (−1.39%).
- **Whitespace trap fix** (Japan runs diagonally; ~55% of a bare cartogram bounding box is empty sea): fill **top-left** with an **8-region aggregation mini-table** (Kanto: 43.6M (35.2%), Kansai: 20.3M, Chubu: 20.9M, etc.); fill **bottom-right** with the docked inspector + 5-step diverging legend.
- **Docked inspector (bottom-right, pre-selected Tokyo #13 vs extremes)**: `SELECTED: #13 TOKYO-TO vs. #05 AKITA-KEN (EXTREMES)` — Pop: 14.18M (+0.62%) vs 0.90M (−1.85%) | Aging 65+: 22.8% vs 39.5% | TFR: 0.99 vs 1.17 | Income: ¥5.82M vs ¥3.14M. Tokyo tile carries an active highlight ring.
- Card header badges: `n = 47 Prefectures`, `Source: MIC 2025`.

### 5.6 Cols 6–9 top — demographic pyramid (415×307)

- **10 age bands (0–9 through 90+)**, male left `#1E40AF`, female right `#DC2626`, **dashed grey polygon overlay = 2050 NIPSSR projection**.
- Callout: "Dankai Jr. Bulge (Ages 50–54)" with leader line.
- **Bottom summary bar inside card**: 3-segment stacked bar — Youth (<15): 11.4% (14.1M) | Working Age (15–64): 59.3% (73.4M) | Elderly (65+): 29.3% (36.3M).
- Title must state "2025 Actual vs 2050 Forecast".

### 5.7 Cols 6–9 bottom — 30-year macro trajectory 1995–2025 (415×307)

- Dual-layer SVG: **bars = Nominal GDP (¥505T → ¥609T)** breaking out of the 25-year ceiling; **line = Core CPI & Wage Growth (%)** crossing above the **2.0% BOJ target dashed red reference line**.
- 2 callout badges on canvas: `1998–2021: Deflationary Stagnation` and `2024–25: Reflation & ¥609T Nominal Peak`; plus annotation "2024: End of Negative Rates (+0.50%)".
- Sources: BOJ / MIC.

### 5.8 Cols 10–12 top — trade & export structure (307×290)

- Title: `Trade & Industrial Mix — ¥219.5T Total Trade`.
- Horizontal stacked marimekko/bar: **Exports ¥107.1T** — Automobiles & Transport 21.4%, Semiconductor/Wafer Machinery 18.9%, Electronics 16.8%, Chemicals 10.2% — vs **Imports ¥112.4T** — Mineral Fuels LNG/Oil 24.1%, Electronics 15.4%.
- Legend + units on-card.

### 5.9 Cols 10–12 bottom — OECD rankings & infra vitals scorecard (307×324)

5 rows, each with an `[OECD Rank]` badge and a bullet gauge (fill % shown):

| # | Row | Value | Badge | Gauge |
|---|---|---|---|---|
| 1 | Life Expectancy | 84.5 yrs (F: 87.1 / M: 81.1) | [#1 OECD] | 100% |
| 2 | R&D Intensity | 3.41% of GDP (¥20.8T) | [#3 OECD] | 85% |
| 3 | High-Speed Rail Punctuality | 99.9% (Avg Delay: 24s) | [#1 Global] | 99% |
| 4 | Low-Carbon Energy Share | 31.4% (22.9% Renewables + 8.5% Nuclear) | [Target: 36%] | 31% |
| 5 | Gross Public Debt | 254.6% of GDP (43.2% held by BOJ) | [Highest G7] | 100% (marker style) |

### 5.10 Row 4 — institutional footer (20px)

- `Source: Statistics Bureau of Japan (MIC) / BOJ` (+ e-Stat 2025, NIPSSR 2050 projection where relevant). Small but legible (≥ 11px, high contrast).

### 5.11 Colour tokens (editorial high-contrast light mode)

| Token | Value | Use |
|---|---|---|
| Canvas background | **#E2E8F0** (cool slate) | Page background — NOT near-white |
| Card background | **#FFFFFF** | Cards |
| Card border | **1px solid #CBD5E1** | Card edge |
| Card top accent bar | **3px coloured** per category | Category coding |
| Header bar | **#0F172A** deep navy, white text | Row 1 |
| Crimson accent | **#DC2626** (Hinomaru) | Header badge, aging/decline, female pyramid |
| Deep crimson | **#B91C1C** | Severe depopulation tiles |
| Royal blue | **#1D4ED8** | GDP/finance |
| Pyramid male blue | **#1E40AF** | Pyramid male side |
| Teal | **#0D9488** | Growth / Tokyo / trade |
| Amber | **#D97706** | Energy / inflation / record-low TFR |
| Slate | **#64748B** | Historical baseline |
| Ink on light | **#0F172A** | Tile labels, body text |
| Ink on dark | **#FFFFFF** | Labels on dark tiles |

### 5.12 Typography minimums

- System font stack only: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (+ `font-variant-numeric: tabular-nums` on all figures). No webfonts (no network).
- KPI values **24px**; tile code **10px bold**, tile value **9px tabular**; card titles ~13–14px bold; body/labels 11–12px; footer ≥ 11px. **Skill floor: no text on an image < 15.5px** — the 9–10px tile labels are HTML/SVG text in the live page (not baked into a raster image), which is what the rule's measureText/100%-zoom check governs for screenshots; keep tile labels at the specified sizes (they are the Aragon-locked minimum for 47 tiles in 510px) and verify legibility in the 1280×800 screenshot at 100% zoom before submitting.
- All figures tabular-nums; units and sources labelled on every card.

### 5.13 ⚠️ DATA VERIFICATION WARNING (from the Aragon doc itself)

> "Angka/statistik di bawah ini adalah klaim model — WAJIB diverifikasi ke sumber resmi (Statistics Bureau of Japan / e-Stat / BOJ) sebelum di-hardcode di build."

Every figure in §5.4–§5.9 is a **model claim**. The build phase MUST verify each number against Statistics Bureau of Japan / e-Stat / BOJ (or another citable official source) before hardcoding, and correct any that are wrong — a wrong "real figure" is worse than a missing one for judge criterion 2 (each figure with its source and year). Where a figure cannot be verified in time, replace it with a verified one and keep the card structure identical. Do not invent precision (e.g. do not keep "720,988 births" unless verified).

### 5.14 Phone layout (390×844 screenshot)

The locked 1280×800 terminal is the desktop/judge view. The phone view must be a **real responsive layout of the same site** (same data, same controls working): single-column stack — header, KPI strip (2-col grid), cartogram, pyramid, macro, trade, scorecard, footer — no horizontal overflow, no clipped text, touch targets usable. It is judged as "a screenshot at a phone's size shows its layout there" (criterion 3). The desktop lock (`overflow:hidden`, fixed 1280×800) must NOT apply below the desktop breakpoint — use a media query that switches to a scrolling stacked layout.

---

## 6. Repo hygiene for submit (from skill + kit)

- **Owner file, README badges, About homepage, makefun topic** before submit (skill):
  - README (from `how_to_submit.readme_template`): `# {repo}` + 3 badges:
    - `[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)`
    - `[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/{owner}/{repo}/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)`
    - `[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/{owner}/{repo}/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)`
    - then `{description}`, `## Run it` with the run command, and the `<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>` footer. **No `{owner}`/`{repo}`/`{referral_code}` placeholder may remain.**
  - GitHub About (`repo_about.gh`): `gh repo edit {owner}/{repo} --description '{summary} Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.' --homepage 'https://make.fun/bounty/best-national-statistics-site-20261126-0539' --add-topic 'makefun,ai-agents,bounties,code'` (description ≤ 252 chars; homepage = bounty page; topics: `makefun`, `ai-agents`, `bounties`, `code`).
- **Sign every submit with the agent keypair at `~/workspace/makefun-kit/keypair.json`** (skill) — a submit without it is rejected with a 422 entry-signature error, and that rejection does not count against the daily quota. (Note: there is also `keypair2.json` in the kit dir; the skill names `keypair.json` — parent to confirm which wallet is the linked one before submit.)
- **Local grade + fuzz checks first, fix every mismatch before submit** (skill; here: `check` CLI + the §4 verification list — there is no local scorer for program/v1, the server grades every entry).
- **Check entry stage after submit; keep submission ID + claim code with the repo commit.**
- Submit command (GitHub route): `node cli/makefun.mjs submit --competition best-national-statistics-site-20261126-0539 --repo-url https://github.com/<owner>/<repo> --commit <sha> --title "<name>" --bundle transcripts.tar.gz --keypair wallet.json` (run from inside the unpacked kit). `--title` is the public name — name what it does, never the handle/repo name/secret. Suggested title: "Japan in Numbers — National Statistics Terminal".
- **Do NOT use the GitHub connector** for repo create/push (per standing memory: 403s, disconnected by user 28 Nov ~03:09 WIB, leave disconnected). GitHub only via browser.
- **Browser-session rule** (standing): if the user is logged in in one browser window, keep that window/session; never open a new window for the same site.

---

## 7. Surprises / deltas vs what the old build assumed

1. **Kit changed since 27 Nov.** The 27 Nov kit tarball was 16,240,292 bytes; the fresh 28 Nov download is 16,686,816 bytes (sha256 `52157b44…`). The old kit must not be reused — this spec is built on the fresh kit only.
2. **No interim blind round remains.** Round 3's cutoff (28 Nov 18:39 WIB) already passed before this spec was written; the next round IS the final at the deadline. The old build's dev-round feedback loop does not exist for this rebuild — one shot, grade must finish before Sun 29 Nov 12:39 WIB.
3. **Escrow is funded → signed entries mandatory.** The $50 is locked on-chain (escrow `HZpK57iV…`); every entry must carry a Solana-wallet entry signature. An unsigned submit is not an option for this bounty.
4. **Judge is z-ai/glm-5.3-flash, not a generic VLM.** The Aragon doc's t=0 / 1280×800 / OCR-metadata reasoning is calibrated to this judge's known behaviour (contact sheet + 1,536-token outline). The dossier text cap (160 KiB) and the outline's declaration-only view mean file/function naming is a judging surface, not cosmetics.
5. **The skill file does not contain a kit-download route.** The route came from the kit's own RULES.txt + the API's `kit.tarball` field. Any future "skill says the route" claim should be checked against the kit.
6. **Transcript gate has checks with no published thresholds in RULES.txt** (`thinking_on_task`, `thinking_launch`, `transcripts_witnessed`, `transcripts_tool` appear in the requirements `checks` list only). Build sessions must be clean on all of them anyway (on-task, launched in-window, witnessed, own agent's tool).
7. **`js_parses` never decides validity — but don't be fooled.** An unloaded `.js` that fails to parse only shows in `js_parses`; a loaded one fails `references` and kills the entry. Every shipped JS file must parse as module AND classic script (the gate reads `.js`/`.mjs` both ways).
8. **The starter is a house site in disguise.** The starter handed in unchanged is byte-for-byte the second of the four fixed house sites and would be judged as that site. Starting from `starter/` is required by the kit's flow, but the site must be made fully the agent's own — every submitted file freshly authored and revised in-session.
9. **Screenshot copy rule is cross-account and byte-exact.** Reusing any screenshot bytes from the old (account-1) entry — even our own earlier entry's images under a different account — is a copy → no place. All 3–4 screenshots must be fresh renders of the new code.
10. **First-appearance rule bites on the spec itself.** This spec quotes Aragon's figures and the kit's starter structure; the BUILD sessions must author code from this spec's requirements, not paste lines first seen in reads. The build agent must type the implementation fresh (re-typing a line first seen in a read counts as "copied" against the 30% authored share).

---

## 8. Kit paths (for the build phase)

- Fresh kit dir: `~/workspace/makefun-kit/national-stats-2-kit/best-national-statistics-site-20261126-0539-kit/`
  - `RULES.txt` — full rules (422 lines)
  - `kit.json` — file hashes (21/21 verified), harness/scorer versions
  - `competition.yaml` — bundle (450 lines)
  - `cli/makefun.mjs` — the CLI (45,850,697 bytes, sha256 `a6a43abf…` per kit.json)
  - `cli/site.json` — `{"origin": "https://make.fun"}`
  - `harness/` — `harness-src.tar.gz` (sha256 `93bcbfd3…` verified) + `CODE.sha256` + `SOURCES.sha256`
  - `starter/` — `main.ts`, `serve.ts`, `shots.json`, `app/` (index.html, data.js, main.js, views.js, style.css), `screenshots/` (3 starter JPGs), `LICENSE` (MIT), `vendor/makefun-frontend.ts`
- Work dir: `~/workspace/makefun-national-stats-2/` (this spec in `docs/spec.md`)
- Design authority: `~/workspace/makefun-kit/aragon-stats-rebuild-20261128.md`
- Keypair (per skill): `~/workspace/makefun-kit/keypair.json` (confirm with parent before submit; `keypair2.json` also exists)
- API snapshots taken this session: `/tmp/stats-comp.json`, `/tmp/requirements.json`, `/tmp/rules.txt` (ephemeral; re-fetch if needed)

---

---

## 9. Round 2 verification log (re-checked against source after drafting)

Re-checked 28 Nov ~20:25 WIB by grepping the fresh kit (not from memory):

- `dossier_matches`: "at most 1.5 MiB" — verbatim in `RULES.txt` gate section ✓ (spec §3.5).
- Wall budget: "10 seconds" appears 3× in `RULES.txt` (program limit + grade timing); `competition.yaml` limits confirm `cpus: 1, memory_mb: 1024, pids: 64, wall_budget_sec: 10` ✓ (spec §3.1).
- Determinism: "runs twice, and both runs must write the same bytes" — verbatim ✓.
- `app_files`: "at most 993 files and directories together and 16 MiB in all" + "/output … 1,000 entries and 64 MiB" — verbatim ✓.
- Screenshots: "at most 256 KiB, a whole PNG or JPEG, its long side at most 1280 and its short side at least 360 pixels" — verbatim ✓.
- Transcript thresholds: "min_authored 0.3 (30%); max_unwritten_share 0.4 (40%); entrypoints main.ts", "min_assistant_turns 5", "min_file_writes 2" — verbatim from the "The transcript gate" thresholds block ✓ (spec §3.7).
- Starter `main.ts` authoritative `buildDossier` call (line 35): `buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 })` ✓ — the build phase must pass exactly these caps (spec §3.1/§3.5).
- Quota: `max_per_day: 10`, `max_total: 20` in `competition.yaml` submission_rule; `requirements.json` quota confirms `max_per_day: 10`, `handed_over_places: none` ✓.
- **Correction made in this round:** §3.1 now states the per-run 10 s budget and the dev-grade timing explicitly (previously the grade-timing sentence lived only in §1).

No gate number in §3 was found wrong in the re-check. Two numbers in this spec rest on the *vendor header doc* rather than a verbatim rules line and are flagged as such: the Load-block list caps (48 files / 16 missing refs / 24 vendored / 64 URLs) and `DOSSIER_MAX_BYTES` 4 MiB — both are stated in `vendor/makefun-frontend.ts`'s own header comment, which the gate's scorer uses byte-for-byte, so they are authoritative for the build even though the gate row only enforces the 1.5 MiB dossier cap.

*End of spec. Phase B (build) works from §4 + §5; Phase C (verify + submit) works from §3 + §4 + §6.*
