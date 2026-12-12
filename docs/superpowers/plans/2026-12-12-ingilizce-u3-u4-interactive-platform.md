# 8. Sınıf İngilizce (Unit 3 & Unit 4) Etkileşimli Ders Platformu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a calm, distraction-free, offline-ready HTML/CSS/JS interactive lesson platform for a 12-year-old 8th-grade student covering MEB Unit 3 ("In the Kitchen") and Unit 4 ("On the Phone") with learn-by-doing micro-lessons, all 48 specified exercises, and two 20-question LGS 2027 practice tests.

**Architecture:** Modular vanilla HTML, CSS, and dual-compatible JavaScript files (browser global namespace `window.IngilizceApp` for zero-server `file://` offline execution + CommonJS exports for `node --test` automated verification). Content data is cleanly separated from pure grading logic (`evaluators.js`), `localStorage` progress management (`state.js`), and DOM renderers (`renderers/`), with inline HTML/SVG visuals for recipes, phone screens, agendas, charts, posters, and message notes.

**Tech Stack:** Semantic HTML5, modular CSS3 (custom properties, responsive grid/flexbox, `@media print`), Vanilla JavaScript (ES2022, zero external dependencies), Node.js `v26` built-in test runner (`node --test`).

**Spec:** User prompt in conversation (`Unit 3 – In the Kitchen` Sections 1–7 + `Unit 4 – On the Phone` Sections 1–7 + calm UI, prominent buttons, 12-year-old 8th-grade suitability, learn-by-doing flow, LGS 2027 question format).

## Global Constraints

- **Offline-first execution:** Must work by double-clicking `ingilizce-ders/index.html` (`file://` protocol) on Windows with zero build step, zero external CDN/font dependencies, and zero `fetch()` calls.
- **Calm, distraction-free color palette:** Paper background `#F8F7F4`, card surface `#FFFFFF`, subtle border `#DDD8CE`, primary text `#1F2933`, muted text `#52606D`, primary accent `#2B4C7E` (slate navy), soft highlight `#EEF2F7`, correct feedback `#2E7D5B` (bg `#EAF5EF`), incorrect feedback `#B84A39` (bg `#FBECE9`), hint/callout `#EFECE6`. No neon colors, no flashing animations, no confetti.
- **Prominent buttons & readability:** All interactive buttons have `min-height: 48px`, `min-width: 48px`, visible `2px` border/contrast, `font-weight: 600`, clear Turkish labels (`Kontrol Et`, `İpucu`, `Temizle`, `Cevabı Gör`), and `3px solid #2B4C7E` keyboard focus ring. Body font size `17px`, line-height `1.6`, system sans-serif stack (`"Segoe UI", Calibri, Arial, sans-serif`).
- **Pedagogical & language rules:** A2 English level; short, clear sentences; Turkish explanations; English examples and exercise prompts; progressive difficulty (easy → hard); Turkish cuisine examples in Unit 3 (Türk kahvesi, menemen, cacık, mercimek çorbası, aşure, gözleme + pizza, pancake, smoothie); realistic phone scenarios in Unit 4 (friend call, doctor appointment, pizza order, cinema tickets, wrong number, busy line, voicemail).
- **LGS 2027 exam fidelity:** 20 four-option (`A–D`) competency-based questions per unit matching exact category counts, balanced answer distribution (5 each of A/B/C/D per 20-question test), and 1-sentence Turkish explanations for every LGS question in the Answer Key.
- **Complete content coverage:** Zero skipped exercises or shortened question counts—every exercise number (1–24) and exact item count from both Unit 3 and Unit 4 specs must be present.

## Review Focus

1. **Offline `file://` compatibility:** Opening `index.html` directly must not use `type="module"` or `fetch()`, which fail under browser CORS on `file://` (pinned in Task 1).
2. **Forgiving student text input normalization:** Extra spaces, capitalization, trailing periods/exclamation marks, and smart apostrophes (`’` vs `'`) must not mark a correct A2 student answer wrong (pinned in Task 2).
3. **Resilient `localStorage` fallback:** Corrupted JSON or blocked storage must never throw an uncaught error; state falls back to in-memory storage cleanly (pinned in Task 3).
4. **Partial/empty exercise submission handling:** Clicking `Kontrol Et` with blank inputs, partial matches, or unselected choices must calmly flag missing items (`Boş bırakılan sorular var`) without crashing or miscalculating scores (pinned in Task 2 & Task 4).
5. **Data integrity across 250+ items per unit:** Every exercise must match the spec's exact item count, every LGS question must have 4 options (`A–D`), a valid answer key, a 1-sentence Turkish explanation, and balanced A/B/C/D counts (pinned in Task 5 & Task 6).

---

## File Structure

```text
ingilizce-ders/
├── index.html                  # Semantic HTML shell, unit tabs, section sidebar, main stage, print view
├── css/
│   ├── tokens.css              # Calm color palette, typography scale, spacing, focus & motion tokens
│   ├── layout.css              # Responsive 2-column (sidebar + reading stage) & mobile drawer layout
│   └── components.css          # Prominent buttons, lesson cards, tables, SVG visual cards, exercise widgets
├── js/
│   ├── evaluators.js           # Pure normalization & grading functions for all exercise types
│   ├── state.js                # localStorage progress, scores, self-assessment & safe fallback
│   ├── renderers/
│   │   ├── lesson.js           # Micro-lesson cards, vocab/grammar tables, inline HTML/SVG visuals
│   │   ├── exercises.js        # Interactive widgets for matching, fill-blank, odd-one-out, crossword, categorize, ordering, error-fix, writing checklist
│   │   └── lgs-test.js         # 20-question LGS 2027 exam runner (practice/exam mode, timer, explanations)
│   ├── data/
│   │   ├── unit3-part1.js      # Unit 3 Sections 1–2 (Vocab Ex 1–5; Processes Ex 6–10)
│   │   ├── unit3-part2.js      # Unit 3 Sections 3–4 (Passive Ex 11–15; Preferences Ex 16–20)
│   │   ├── unit3-part3.js      # Unit 3 Sections 5–7 (Reading/Writing Ex 21–22; LGS 20Q; Review Ex 23–24)
│   │   ├── unit4-part1.js      # Unit 4 Sections 1–2 (Vocab Ex 1–5; Phone Expressions Ex 6–10)
│   │   ├── unit4-part2.js      # Unit 4 Sections 3–4 (Messages Ex 11–15; Plans/Inquiries Ex 16–20)
│   │   └── unit4-part3.js      # Unit 4 Sections 5–7 (Reading/Writing Ex 21–22; LGS 20Q; Review Ex 23–24)
│   └── app.js                  # App initialization, unit/section navigation, progress bar, Answer Key view
└── tests/
    ├── structure.test.js       # Verifies offline script loading, zero external links, required CSS tokens
    ├── evaluators.test.js      # Unit tests for normalization & all exercise graders
    ├── state.test.js           # Unit tests for progress persistence & storage fallback
    ├── renderers.test.js       # Tests visual card generators & exercise HTML structure
    ├── unit3-data.test.js      # Schema, exact item counts, and LGS balance tests for Unit 3
    ├── unit4-data.test.js      # Schema, exact item counts, and LGS balance tests for Unit 4
    └── app-integration.test.js # End-to-end wiring check across all data modules and evaluators
```

---

### Task 1: Project Scaffold, Calm Design System CSS & Offline Shell

**Files:**
- Create: `ingilizce-ders/index.html`
- Create: `ingilizce-ders/css/tokens.css`
- Create: `ingilizce-ders/css/layout.css`
- Create: `ingilizce-ders/css/components.css`
- Test: `ingilizce-ders/tests/structure.test.js`

**Interfaces:**
- Consumes: None
- Produces: DOM mount points in `index.html`: `#unit-tabs`, `#section-nav`, `#progress-bar-fill`, `#progress-label`, `#main-stage`, `#answer-key-toggle`, `#print-btn`, `#reset-unit-btn`. Script load order: `evaluators.js` → `state.js` → `renderers/lesson.js` → `renderers/exercises.js` → `renderers/lgs-test.js` → `data/unit3-*.js` → `data/unit4-*.js` → `app.js`.

- [ ] **Step 1: Write the failing structure test**

Create `ingilizce-ders/tests/structure.test.js` asserting:
1. `index.html` exists, has `<html lang="tr">`, contains all 8 required DOM mount IDs (`#unit-tabs`, `#section-nav`, `#progress-bar-fill`, `#progress-label`, `#main-stage`, `#answer-key-toggle`, `#print-btn`, `#reset-unit-btn`).
2. `index.html` contains zero `type="module"`, zero `https://` or `http://` external stylesheet/script URLs (Review Focus #1: offline `file://` safety).
3. `css/tokens.css` defines `--bg-paper: #F8F7F4`, `--accent-primary: #2B4C7E`, `--ok-text: #2E7D5B`, `--err-text: #B84A39`, and `--btn-min-h: 48px`.
4. `css/components.css` defines `.btn` with `min-height: var(--btn-min-h)` and `:focus-visible` outline rule.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/structure.test.js`
Expected: FAIL with `ENOENT` (files do not exist yet).

- [ ] **Step 3: Create `ingilizce-ders/css/tokens.css`, `layout.css`, `components.css`, and `index.html`**

- `tokens.css`: Exact calm palette variables, `17px` base font, `1.6` line-height, `48px` button minimum height, `@media (prefers-reduced-motion: reduce)` rule.
- `layout.css`: Clean top header with Unit 3 / Unit 4 switcher pills, sticky horizontal progress bar, left section navigator (collapses cleanly to top scrollable strip on narrow screens), centered `max-width: 820px` main stage, `@media print` rules hiding chrome.
- `components.css`: Tactile `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost` styles (`min-height: 48px`, `border-radius: 10px`, clear hover/active/focus-visible states); micro-lesson `.lesson-card`; `.vocab-table`; `.visual-card` (recipe card, phone screen mockup, voicemail card, agenda table, poster, bar chart); exercise widget styles (`.match-grid`, `.word-bank`, `.blank-input`, `.choice-btn`, `.crossword-grid`, `.bucket-grid`, `.order-list`, `.checklist`, `.lgs-card`, `.feedback-banner`).
- `index.html`: Semantic landmark structure (`<header>`, `<nav>`, `<main id="main-stage">`, `<footer>`) and classic `<script defer>` tags in exact dependency order.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/structure.test.js`
Expected: PASS (all assertions pass).

---

### Task 2: Pure Exercise Evaluators & Answer Normalization

**Files:**
- Create: `ingilizce-ders/js/evaluators.js`
- Test: `ingilizce-ders/tests/evaluators.test.js`

**Interfaces:**
- Consumes: None
- Produces: `window.IngilizceApp.Evaluators` (and `module.exports` in Node):
  - `normalizeAnswer(str: string) -> string`
  - `gradeFillBlank(userAnswers: string[], expectedList: (string | string[])[]) -> { correct: number, total: number, unanswered: number, results: ('correct'|'incorrect'|'empty')[] }`
  - `gradeMatching(userPairs: Record<string, string>, expectedPairs: Record<string, string>) -> { correct: number, total: number, unanswered: number, results: Record<string, 'correct'|'incorrect'|'empty'> }`
  - `gradeOrdering(userOrder: string[], expectedOrder: string[]) -> { correct: number, total: number, isExact: boolean, results: ('correct'|'incorrect')[] }`
  - `gradeCategorize(userMap: Record<string, string>, expectedMap: Record<string, string>) -> { correct: number, total: number, unanswered: number, results: Record<string, 'correct'|'incorrect'|'empty'> }`
  - `gradeMultipleChoice(userAnswers: Record<string, string>, expectedAnswers: Record<string, string>) -> { correct: number, total: number, unanswered: number, results: Record<string, 'correct'|'incorrect'|'empty'> }`
  - `gradeCrossword(userWords: Record<string, string>, expectedWords: Record<string, string>) -> { correct: number, total: number, unanswered: number, results: Record<string, 'correct'|'incorrect'|'empty'> }`
  - `calculateLgsScore(correct: number, wrong: number, total: number) -> { correct: number, wrong: number, blank: number, net: number, percent: number }` (LGS 3 yanlış 1 doğruyu götürür net formula: `Math.max(0, +(correct - wrong / 3).toFixed(2))`).

- [ ] **Step 1: Write the failing evaluator tests**

Create `ingilizce-ders/tests/evaluators.test.js` testing:
1. `normalizeAnswer`: trims whitespace, collapses multiple spaces, lowercases using English locale (handling `'  First, '` → `'first'`, `"I’d rather"` → `"i'd rather"`, `"The water is boiled."` → `"the water is boiled"`) (Review Focus #2).
2. `gradeFillBlank`: accepts string or array of valid variants (e.g. `["is baked", "'s baked"]`), marks empty strings as `'empty'` and counts `unanswered` accurately (Review Focus #4).
3. `gradeMatching`, `gradeOrdering`, `gradeCategorize`, `gradeMultipleChoice`, `gradeCrossword`: exact scoring on full, partial, and empty submissions.
4. `calculateLgsScore(17, 3, 20)` returns `{ correct: 17, wrong: 3, blank: 0, net: 16, percent: 85 }`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/evaluators.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `ingilizce-ders/js/evaluators.js`**

Implement all 8 pure functions using an IIFE that attaches to `window.IngilizceApp.Evaluators` in browser and exports via `module.exports` in Node.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/evaluators.test.js`
Expected: PASS.

---

### Task 3: State & Progress Persistence Manager

**Files:**
- Create: `ingilizce-ders/js/state.js`
- Test: `ingilizce-ders/tests/state.test.js`

**Interfaces:**
- Consumes: None
- Produces: `window.IngilizceApp.State` (and `module.exports`):
  - `createStore(storageLike?: Storage, storageKey?: string) -> Store`
  - `Store.getState() -> { activeUnit: 'unit3'|'unit4', activeSection: number, completedExercises: Record<string, { correct: number, total: number }>, savedInputs: Record<string, unknown>, selfAssessment: Record<string, 'yes'|'no'>, lgsResults: Record<string, { correct: number, wrong: number, blank: number, net: number }> }`
  - `Store.setActiveView(unit: 'unit3'|'unit4', section: number) -> void`
  - `Store.saveExerciseResult(exerciseId: string, result: { correct: number, total: number }, inputs: unknown) -> void`
  - `Store.saveSelfAssessment(itemId: string, value: 'yes'|'no') -> void`
  - `Store.saveLgsResult(unit: 'unit3'|'unit4', score: { correct: number, wrong: number, blank: number, net: number }) -> void`
  - `Store.getUnitProgress(unit: 'unit3'|'unit4', totalExercises: number) -> { completed: number, total: number, percent: number }`
  - `Store.resetUnit(unit: 'unit3'|'unit4') -> void`

- [ ] **Step 1: Write the failing state tests**

Create `ingilizce-ders/tests/state.test.js` testing:
1. Saving and reloading `activeUnit`, `completedExercises`, `selfAssessment`, and `lgsResults` with a mock `Storage`.
2. Corrupted JSON in `storageLike.getItem` and throwing `setItem` (private browsing quota error) never throw and fall back to clean in-memory state (Review Focus #3).
3. `getUnitProgress('unit3', 24)` computes accurate completion count and rounded percentage, and `resetUnit('unit3')` clears only `unit3` keys while preserving `unit4`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/state.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `ingilizce-ders/js/state.js`**

Implement `createStore` with `try/catch` around `getItem`/`setItem`, default storage key `'ingilizce_lgs2027_v1'`, and dual browser/Node export.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/state.test.js`
Expected: PASS.

---

### Task 4: Visual Micro-Lesson & Interactive Exercise Renderers

**Files:**
- Create: `ingilizce-ders/js/renderers/lesson.js`
- Create: `ingilizce-ders/js/renderers/exercises.js`
- Create: `ingilizce-ders/js/renderers/lgs-test.js`
- Test: `ingilizce-ders/tests/renderers.test.js`

**Interfaces:**
- Consumes: `IngilizceApp.Evaluators`, `IngilizceApp.State`
- Produces:
  - `window.IngilizceApp.LessonRenderer`:
    - `renderLessonBlock(lesson: LessonSpec) -> string` (HTML string for micro-lesson cards, 3-group vocabulary tables, grammar comparison tables, common mistakes boxes, and Turkish/English example cards)
    - `renderVisualCard(visual: VisualSpec) -> string` (renders `type`: `'recipe' | 'table' | 'barchart' | 'phone-screen' | 'phone-note' | 'voicemail' | 'agenda' | 'poster' | 'picture-steps' | 'dialogue'` using clean semantic HTML + crisp inline SVG icons)
  - `window.IngilizceApp.ExerciseRenderer`:
    - `renderExerciseCard(exercise: ExerciseSpec, savedState?: unknown) -> string` (supports types: `'matching'`, `'fill-blank'`, `'odd-one-out'`, `'crossword'`, `'categorize'`, `'visual-choice'`, `'ordering'`, `'true-false'`, `'error-correction'`, `'choice'`, `'transform'`, `'reading'`, `'writing'`, `'roleplay'`, `'mixed-review'`, `'self-assessment'`)
    - `bindExerciseEvents(container: HTMLElement, exercises: ExerciseSpec[], store: Store, onProgress: () => void) -> void` (wires `Kontrol Et`, `İpucu`, `Temizle`, `Cevabı Gör`, ordering up/down buttons, matching click-to-pair buttons, categorization bucket buttons, and self-assessment ✔/✘ toggles)
  - `window.IngilizceApp.LgsTestRenderer`:
    - `renderLgsTest(unitId: string, testSpec: LgsTestSpec, savedResult?: unknown) -> string`
    - `bindLgsTestEvents(container: HTMLElement, unitId: string, testSpec: LgsTestSpec, store: Store, onProgress: () => void) -> void` (supports Practice Mode with instant feedback OR Exam Mode with optional 25-minute calm timer, question jump pills, final LGS net score summary, and 1-sentence Turkish explanation per question)

- [ ] **Step 1: Write the failing renderer tests**

Create `ingilizce-ders/tests/renderers.test.js` testing:
1. `renderVisualCard` outputs valid HTML for every visual type (`recipe`, `phone-screen`, `phone-note`, `barchart`, `agenda`, `poster`, `picture-steps`) with zero broken `<img>` tags.
2. `renderExerciseCard` includes prominent action buttons (`Kontrol Et`, `Temizle`) for graded exercises, and renders `crossword` clue lists + inputs and `ordering` up/down controls (`Yukarı`, `Aşağı`) for accessible non-drag ordering (Review Focus #5).
3. `renderLgsTest` renders all 20 question cards, option buttons `A`–`D`, and mode toggle (`Alıştırma Modu` / `Deneme Modu`).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/renderers.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `lesson.js`, `exercises.js`, and `lgs-test.js`**

- Build clean, escaped HTML string builders (with an `escapeHtml` helper) so renderers are pure and testable in Node without requiring a DOM emulator, plus clean event delegation in `bindExerciseEvents` and `bindLgsTestEvents`.
- Every interactive control uses tactile buttons (no fragile HTML5 drag-and-drop-only interactions; ordering uses clear `▲` / `▼` buttons, matching uses click-left then click-right pairing, categorization uses word chips + category buttons).
- Feedback banners use calm colors (`--ok-bg` / `--err-bg`) and clear Turkish messages including unanswered item warnings (`Boş bırakılan X soru var`).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/renderers.test.js`
Expected: PASS.

---

### Task 5: Unit 3 ("In the Kitchen") Complete Content Data (Sections 1–7 + LGS 2027 20Q Test)

**Files:**
- Create: `ingilizce-ders/js/data/unit3-part1.js`
- Create: `ingilizce-ders/js/data/unit3-part2.js`
- Create: `ingilizce-ders/js/data/unit3-part3.js`
- Test: `ingilizce-ders/tests/unit3-data.test.js`

**Interfaces:**
- Consumes: `LessonSpec`, `VisualSpec`, `ExerciseSpec`, `LgsTestSpec` shapes from Task 4
- Produces: `window.IngilizceApp.Data.unit3` assembled from `part1` (Sections 1–2), `part2` (Sections 3–4), `part3` (Sections 5–7), each exported for Node testing.

- [ ] **Step 1: Write the failing Unit 3 data completeness & LGS balance test**

Create `ingilizce-ders/tests/unit3-data.test.js` asserting:
1. All 7 sections exist with Turkish micro-lessons paired before exercises.
2. Exact exercise numbers `1` through `24` exist with exact spec item counts:
   - Ex 1 (matching: 10), Ex 2 (fill-blank: 10), Ex 3 (odd-one-out: 8), Ex 4 (crossword: 12 words), Ex 5 (categorize: 15 words into `Verbs / Ingredients / Kitchen Utensils`).
   - Ex 6 (ordering: 3 recipes × 5–6 steps), Ex 7 (fill-blank: 8), Ex 8 (picture-steps writing: 6 steps), Ex 9 (true-false: 8), Ex 10 (error-correction: 8).
   - Ex 11 (is/are choice: 10), Ex 12 (V3 fill-blank: 10), Ex 13 (active→passive transform: 10), Ex 14 (imperative→passive recipe: 8), Ex 15 (Turkish coffee passive reading + 6 questions).
   - Ex 16 (prefer/rather/to/than choice: 10), Ex 17 (transform: 8), Ex 18 (table interpretation: 8), Ex 19 (2 dialogues, 10 blanks total), Ex 20 (express yourself: 5 prompts).
   - Ex 21 (food blog reading 180–200 words + 5 MC + 3 open-ended), Ex 22 (guided recipe writing + checklist).
   - Ex 23 (mixed review: 15 questions), Ex 24 (self-assessment `I can ...` checklist: ≥6 items).
3. Section 6 LGS 2027 Test has exactly 20 questions, each with 4 options (`A`, `B`, `C`, `D`), valid `answer`, non-empty Turkish `explanation`, exact category distribution (4 dialogue, 4 table/chart, 3 ordering, 3 visual/menu/poster, 3 reading/inference, 3 context vocabulary), and balanced answer key (5 A, 5 B, 5 C, 5 D) (Review Focus #5).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/unit3-data.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Author `unit3-part1.js`, `unit3-part2.js`, and `unit3-part3.js`**

- Author complete, accurate A2 English content with Turkish explanations, Turkish cuisine examples (Türk kahvesi, menemen, cacık, mercimek çorbası, aşure, gözleme) plus pizza/pancake/smoothie, progressive difficulty, hints, and rich inline visual specs (`recipe`, `table`, `barchart`, `picture-steps`, `poster`).
- Ensure every LGS 2027 question is competency-based (inference, visual/table reading, context clue, NOT-question, sequencing) with plausible distractors and a clear 1-sentence Turkish explanation.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/unit3-data.test.js`
Expected: PASS.

---

### Task 6: Unit 4 ("On the Phone") Complete Content Data (Sections 1–7 + LGS 2027 20Q Test)

**Files:**
- Create: `ingilizce-ders/js/data/unit4-part1.js`
- Create: `ingilizce-ders/js/data/unit4-part2.js`
- Create: `ingilizce-ders/js/data/unit4-part3.js`
- Test: `ingilizce-ders/tests/unit4-data.test.js`

**Interfaces:**
- Consumes: `LessonSpec`, `VisualSpec`, `ExerciseSpec`, `LgsTestSpec` shapes from Task 4
- Produces: `window.IngilizceApp.Data.unit4` assembled from `part1` (Sections 1–2), `part2` (Sections 3–4), `part3` (Sections 5–7), each exported for Node testing.

- [ ] **Step 1: Write the failing Unit 4 data completeness & LGS balance test**

Create `ingilizce-ders/tests/unit4-data.test.js` asserting:
1. All 7 sections exist with Turkish micro-lessons paired before exercises (including phrasal verbs box, formal/informal comparison table, phone message note template, voicemail example, Present Continuous for future plans).
2. Exact exercise numbers `1` through `24` exist with exact spec item counts:
   - Ex 1 (matching 10 phrasal verbs), Ex 2 (fill-blank: 10), Ex 3 (odd-one-out: 8), Ex 4 (crossword: 12 words), Ex 5 (visual phone screen choice: 6 screens).
   - Ex 6 (best reply choice: 10), Ex 7 (dialogue ordering: 3 dialogues × 6–8 lines), Ex 8 (Formal/Informal categorize: 10), Ex 9 (error-correction: 8), Ex 10 (2 dialogues, 10 blanks total).
   - Ex 11 (3 dialogues → phone note fill: 3 notes), Ex 12 (reported message transform: 8), Ex 13 (voicemail reading + 5 questions), Ex 14 (4 SMS/voicemail writing prompts), Ex 15 (leave/take/call back/tell/ask fill-blank: 10).
   - Ex 16 (invitation/accept/refuse choice: 10), Ex 17 (weekly agenda interpretation: 8), Ex 18 (8 invitations: accept + excuse/refuse), Ex 19 (poster/menu inquiry Q&A: 6), Ex 20 (4 pair roleplay cards A/B).
   - Ex 21 (Phone manners / Teenagers & mobile phones reading 180–200 words + 5 MC + 3 open-ended), Ex 22 (10-line phone dialogue writing + checklist).
   - Ex 23 (mixed review: 15 questions), Ex 24 (self-assessment `I can ...` checklist: ≥6 items).
3. Section 6 LGS 2027 Test has exactly 20 questions, 4 options (`A–D`), valid `answer`, 1-sentence Turkish `explanation`, exact category distribution (5 phone dialogue, 3 phone note, 3 agenda/table, 3 dialogue ordering, 3 phone screen/SMS/poster visual, 3 reading/inference), and balanced answer key (5 A, 5 B, 5 C, 5 D) (Review Focus #5).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/unit4-data.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Author `unit4-part1.js`, `unit4-part2.js`, and `unit4-part3.js`**

- Author complete, realistic A2 phone scenarios (friend call, doctor appointment, pizza order, cinema tickets, wrong number, busy line, voicemail) with inline visual cards (`phone-screen`, `phone-note`, `voicemail`, `agenda`, `poster`), progressive difficulty, hints, and LGS 2027 questions with 1-sentence Turkish explanations.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test ingilizce-ders/tests/unit4-data.test.js`
Expected: PASS.

---

### Task 7: Application Bootstrapper, Navigation, Answer Key & Print Mode

**Files:**
- Create: `ingilizce-ders/js/app.js`
- Test: `ingilizce-ders/tests/app-integration.test.js`

**Interfaces:**
- Consumes: `IngilizceApp.Evaluators`, `IngilizceApp.State`, `IngilizceApp.LessonRenderer`, `IngilizceApp.ExerciseRenderer`, `IngilizceApp.LgsTestRenderer`, `IngilizceApp.Data.unit3`, `IngilizceApp.Data.unit4`
- Produces: `window.IngilizceApp.App` with `init(doc?: Document)`, `renderAnswerKey(unitData) -> string`, `getUnitTotalExercises(unitData) -> number`.

- [ ] **Step 1: Write the failing integration test**

Create `ingilizce-ders/tests/app-integration.test.js` testing:
1. `getUnitTotalExercises` returns `25` (24 exercises + 1 LGS test) for both `unit3` and `unit4`.
2. `renderAnswerKey(unit3)` and `renderAnswerKey(unit4)` include all 7 section headers, all exercise numbers `1`–`24`, and all 20 LGS answers with their 1-sentence Turkish explanations.
3. Rendering every section (`0`–`6`) of both `unit3` and `unit4` through `LessonRenderer`, `ExerciseRenderer`, and `LgsTestRenderer` succeeds with zero thrown errors and non-empty HTML.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test ingilizce-ders/tests/app-integration.test.js`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `ingilizce-ders/js/app.js`**

Implement unit tab switching (`Unit 3: In the Kitchen` / `Unit 4: On the Phone`), section sidebar navigation (`Bölüm 1` – `Bölüm 7` + `Cevap Anahtarı`), Previous/Next section footer buttons, live progress bar, `Yazdır` button (`window.print()`), and `Üniteyi Sıfırla` confirmation button.

- [ ] **Step 4: Run full Node test suite**

Run: `node --test ingilizce-ders/tests/*.test.js`
Expected: PASS (all test files pass with 0 failures).

---

### Task 8: End-to-End Browser & Accessibility Verification

**Files:**
- Verify: `ingilizce-ders/index.html` (opened in real browser)

**Interfaces:**
- Consumes: Complete `ingilizce-ders/` bundle from Tasks 1–7
- Produces: Verified offline application with zero console errors and confirmed visual/UX quality.

- [ ] **Step 1: Run the full automated test suite**

Run: `node --test ingilizce-ders/tests/*.test.js`
Expected: 100% PASS.

- [ ] **Step 2: Verify live rendering, interactions, and calm UI in browser**

Open `ingilizce-ders/index.html` in a browser (via local server or `file://`) and verify:
1. Zero console errors and zero failed network requests.
2. Calm paper background (`#F8F7F4`), readable typography, buttons ≥ 48px height, visible focus outlines.
3. Unit 3 ↔ Unit 4 switching, Section 1–7 navigation, completing a sample exercise (matching, fill-blank, ordering, crossword), checking partial-submission warning, running LGS 2027 Practice/Exam mode, opening `Cevap Anahtarı`, and reloading page to confirm `localStorage` persistence.

- [ ] **Step 3: Fix any visual or interaction issues found and re-run tests**

Run: `node --test ingilizce-ders/tests/*.test.js`
Expected: PASS.
