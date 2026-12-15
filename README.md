# Acadza DOST 2.0 — Product Concept

Interactive, 100% client-side founder-demo prototype for **acadza.com**, an Indian JEE/NEET EdTech platform. Designed to match the live Acadza visual language (warm cream navbar, mint hero bands, orange keyword headlines, and primary CTA blue) while introducing two new product workflows:

1. **Daily Mission** — A 3-minute diagnostic onboarding wizard that calibrates study time, backlog chapters, and speed/concept baseline into an adaptive 3-block daily study dashboard with a 7-day de-clutter strip and contextual Free-to-Gold conversion flow.
2. **Picking Power Heatmap** — A post-test JEE Main Mock #14 autopsy (30 questions on a 120-mark scale) featuring a 2×2 Time-vs-Difficulty matrix, Question Autopsy panel synced to a Revision DOST Queue, **What-If Skip Discipline Simulator**, **AIR-50 Ghost** pacing timeline, and private 1v1 peer challenge modal.

Everything runs purely in the browser on pre-populated JEE Main data (`src/data/*`) with `localStorage` persistence—no backend required.

---

## Quick Start & Scripts

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal (default `http://localhost:5173`).

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts Vite dev server and runs startup dev assertions (`src/lib/assertions.ts`) |
| `npm run typecheck` | Runs strict TypeScript check (`tsc --noEmit`) |
| `npm test` | Runs Vitest unit tests (`src/lib/__tests__/core.test.ts`) |
| `npm run build` | Runs `tsc && vite build` to produce the production bundle in `dist/` |
| `npm run preview` | Serves the production build locally for inspection |

---

## Tech Stack

- **Framework:** React 18 (`react`, `react-dom`) + Vite 6
- **Language:** TypeScript (strict mode: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`)
- **Styling:** Tailwind CSS 3 + custom CSS utilities (`src/index.css`)
- **Icons & Charts:** `lucide-react` icons + responsive, keyboard-accessible inline SVG visualizations
- **Testing:** Vitest (`vitest run`)

---

## Global Chrome & Demo Controls

- **Sticky Cream Navbar (`src/components/layout/Navbar.tsx`):**
  - Left: Inline SVG `<AcadzaLogo />` (navy gear emblem with concentric ring + uppercase `ACADZA` wordmark in `Montserrat 800`).
  - Center: `Daily Mission` and `Picking Power Heatmap` tabs (active tab uses `#1148F5` text and 2px bottom underline; `focus-visible:ring-2` prevents mouse-click focus borders), plus `Acadza DOST` to open the preserved 7-DOST drawer.
  - Right: Live `Revision Queue` count badge (opens `RevisionQueueDrawer`), inert orange-outlined `Login`, and primary blue `Free Trial` (opens `GoldComparisonModal`).
  - Responsive: Collapses cleanly into a mobile sheet menu below `lg`.
- **Demo Context Bar (`src/components/layout/DemoContextBar.tsx`):**
  - `DOST 2.0 Concept` badge.
  - **Quick Persona** dropdown with 3 instant presets (`src/lib/personas.ts`):
    - `Fresh Signup` — Starts Tab 1 at Onboarding Step 1 (`1.5 hrs` default), empty revision queue, Tab 2 cutoff at `300s`.
    - `Aarav — Class 12 JEE Backlog` — Opens Tab 1 dashboard (`2.0 hrs/day` / `120 Min Plan`, 4 backlog chapters, Warm-Up Block 1 completed, `Q24` queued).
    - `Diya — Dropper Mock Analyzer` — Opens Tab 2 (`2.5 hrs/day` / `150 Min Plan`, `Q24`/`Q6`/`Q29` queued, What-If cutoff pre-set to `120s`).
  - **Reset Demo** button — Clears `localStorage` (`acadza_dost2_demo_v1`) and restores Fresh Signup defaults immediately.
  - **Collapsible Metric Target Line** — Shows `"Targets Day-1 Activation & Free-to-Paid Conversion"` on Tab 1 and `"Targets D30 Retention & Low-CAC Peer-Challenge Organic Growth"` on Tab 2 while keeping Persona and Reset always accessible.
- **Preserved 7-DOST Drawer & Free-vs-Gold Modal:**
  - `DostDrawer.tsx` lists all 7 existing DOST modules (`Study Material`, `Practice`, `Formula Sheet`, `Backlog Remover`, `Revision`, `Chanakya`, `Speed Booster`) and how each powers DOST 2.0.
  - `GoldComparisonModal.tsx` mirrors live `acadza.com`'s comparison table (green check / red cross badges, `#F3F3F3` Free header, `#E1671B` orange Gold header with white inverse logo, `Gold Plan • ₹5,899/yr`).

---

## Module 1: Daily Mission (`src/components/daily-mission/`)

### Part A — 4-Step Diagnostic Onboarding (`OnboardingWizard.tsx`)
Rendered on a mint hero band (`#EAFBF2`) with faint edge math/molecule SVG doodles (`HeroDoodles.tsx`) and a `"Skip & Preview Sample Mission →"` shortcut (loads a sample plan at `1.5 hrs` / `90 Min Plan`):
1. **Step 1 — Exam & Time Budget:** Target exam cards (`JEE Main Jan '27`, `JEE Main Apr '27`, `JEE Advanced '27`, `NEET '27`), daily study slider (`1.0–3.5 hrs`, step `0.5`, live weekly hours total), and primary tension selector (`Clearing Chapter Backlogs`, `Low Mock Speed & Silly Errors`, `Forgetting Formulas`, `No Daily Structure`).
2. **Step 2 — Backlog Chapter Picker:** Select `2–5` chapters across 14 grouped JEE/NEET topics (`Maths`, `Physics`, `Chemistry`), highlighting `Definite Integration` and `Modern Physics` with orange `High Weightage` tags.
3. **Step 3 — Timed 3-Question Micro-Diagnostic:** One Maths, Physics, and Chemistry MCQ (`src/data/diagnostic.ts`) with a live `JetBrains Mono` per-question stopwatch and instant Anshul Sir explanation, computing a baseline diagnostic chip (e.g., `Conceptually Strong • Moderate Speed`, `Fast but Careless`, `Formula Recall Needed`, `Build Fundamentals First`).
4. **Step 4 — Plan Generation:** Smooth `0.8s` progress-bar transition into Today's Mission dashboard.

### Part B — "Today's Mission" Dashboard (`MissionDashboard.tsx`)
- **Deterministic Time Allocation (`computeBlockDurations` in `src/lib/plan.ts`):** Splits `totalMin = dailyHours * 60` (`60, 90, 120, 150, 180, 210`) into 5-minute units via largest-remainder allocation (`20%` Warm-Up / `45%` Backlog Crusher / `35%` Active Recall Sprint), resolving remainder ties in favor of **Backlog Crusher**.
- **Hero Header:** Personalized greeting, exam & minute badge, animated `0/3 Blocks Done` progress bar, and habit-loop pill (`Day 1 Streak` + `1 Streak Freeze Available` with keyboard-accessible explanation tooltip).
- **3 Equal-Height Mission Block Cards (`items-stretch`):**
  1. **1. Warm-Up Recall (`Formula Sheet DOST`):** Single flip-card view with a `1 / 3` `Prev`/`Next` switcher and dot progress indicators; flips smoothly to reveal formula + Anshul Sir memory tip, with `Confident ✓` / `Revise Tomorrow` ratings that auto-complete Block 1 once all 3 cards are rated.
  2. **2. Backlog Crusher (`Backlog Remover + Study Material DOST`):** Targets the highest-weightage selected chapter (`getHighestWeightageChapter`), featuring a previewable micro-lecture with 3 takeaways and 3 expandable foundational checkpoints with hints and answers.
  3. **3. Active Recall Sprint (`Practice + Speed Booster DOST`):** Launches a 3-question timed sprint (`Target: < 90 sec/question`) drawn from the user's selected chapters, updating the readiness meter and completion state.
- **7-Day Backlog De-Clutter Strip:** Mon–Sun schedule (`buildSevenDayPlan`) auto-spacing selected chapters (`Day 1 = Active`, `Day 4 = Spaced Revision`, `Day 7 = Mini Mock`).
- **Contextual Conversion Card:** Appears once ≥ 1 block is checked (`bg-[#E1671B]` with white text: *"Nice start! Unlock Days 2–7, Unlimited AI DOST & Test Series — Acadza Gold ₹5,899/yr"*), opens the Free-vs-Gold modal, and is dismissible.
- **Full 14-Chapter Content Map (`src/data/chapters.ts`):** Every chapter includes 2 flip-cards, 1 micro-lecture, 3 checkpoints, and 2 timed sprint questions.

---

## Module 2: Picking Power Heatmap (`src/components/picking-power/`)

### Dataset & Pure Analytics (`src/data/mock14.ts`, `src/lib/analytics.ts`, `src/lib/percentile.ts`)
- **Mock #14 Dataset (`MOCK_14_QUESTIONS`):** 30 JEE Main questions (`Q1–Q10` Physics, `Q11–Q20` Chemistry, `Q21–Q30` Maths) on a `120`-mark scale (`18` correct `+4`, `4` incorrect `-1`, `8` unattempted `0` = `68/120`).
- **4 Sunk-Cost Traps (`traps(data)`):** `difficulty === 'Hard' && studentTimeSec > 180 && outcome <= 0`:
  - `Q6` Rotational Motion (`200s`, `-1`, Ghost `46s`)
  - `Q9` Electrostatics (`185s`, `-1`, Ghost `39s`)
  - `Q24` Definite Integration (`260s`, `-1`, median `135s`, Ghost `42s` — worst trap)
  - `Q29` Vectors & 3D (`190s`, `-1`, Ghost `51s`)
- **4 Unattempted Easy/Medium Questions:** `Q16` Electrochemistry (`130s` median), `Q8` Modern Physics (`140s` median), `Q19` Coordination Compounds (`150s` median), `Q10` Current Electricity (`160s` median).
- **Picking Power Index (`pickingPowerIndex`):** `55 × (Easy/Med Attempted / Total Easy/Med) + 45 × (Hard Qs ≤ 180s or Hit / Total Hard) − 6 × Traps`, clamped `[0, 100]` (`46/100` for Mock #14 vs `100/100` for the AIR-50 Ghost).
- **What-If Skip Simulator (`simulate(data, cutoffSec)`):**
  - At `300s` (*As attempted*): `0s` freed, `0` unlocked, **`+0`** (`68/120`).
  - At `180s`: `115s` freed, `0` unlocked, **`+4`** (`72/120`).
  - At `120s`: `355s` freed, `2` unlocked (`Q16`, `Q8`), **`+12`** (`80/120`).
  - At `90s` (*recommended*): `475s` freed (`7.9 min`), `3` unlocked (`Q16`, `Q8`, `Q19`; `420s ≤ 475s`, `Q10` needs `580s` so stops), **`+16`** (`68 → 84/120`, percentile `97.8 → 98.9 %ile`).
- **Percentile Table (`src/lib/percentile.ts`):** Monotonic 0–120 score lookup (`68 → 97.8`, `84 → 98.9`) with displayed band `point −0.5 / +0.6`.

### Visualizations & Interactions
1. **KPI Strip (4 Cards):** Score & Percentile Band, Picking Power Index, Sunk-Cost Traps Hit (`4 traps • 13.9 min burned`), and Marks Left on the Table (`+16 Marks`, linked to `simulate(data, 90).jump`), each with an `<InfoTooltip />` formula card.
2. **2×2 Time-vs-Difficulty Matrix & 30-Tile Grid (`PickingPowerScatter.tsx`):** Subject/Outcome filters, `Highlight Sunk-Cost Traps Only` toggle, vertical reference lines at `90s` and `180s`, bottom-right `SUNK-COST TRAP ZONE` label inside the top-right shaded quadrant, static double-ring crimson halos on traps, and clean hover/selected QID labels.
3. **Question Autopsy Panel (`QuestionAutopsyPanel.tsx`):** Defaults to `Q24`, updates on any scatter dot or grid tile click, shows a 3-bar comparison (`You`, `Cohort Median`, `AIR-50 Ghost`), Anshul Sir coaching insight per `ErrorTag`, and persistent `"Add to Revision DOST Queue"` toggle (`"Queued ✓"`).
4. **What-If Skip Discipline Simulator (`WhatIfSimulator.tsx`):** `60s–300s` slider (`step=5`), quick-set buttons, freed minutes, clickable unlocked question chips, projected score, and percentile lift.
5. **Pacing Ghost Timeline & 1v1 Challenge (`PacingGhostTimeline.tsx`, `PeerChallengeModal.tsx`):** Cumulative score vs. elapsed minutes derived directly from `paceSeries(MOCK_14_QUESTIONS)`, highlighting the first trap stall at `Q6`, paired with a private 1v1 challenge card (`Mode: Private 1v1 Link (Zero Public Ranking)`) and copy-link modal.

---

## Design System & Editing Tokens

All visual tokens live in **`src/theme.ts`** and are consumed directly by **`tailwind.config.ts`**:

- **Surfaces & Text:** Canvas `#FCFCFC`, Body `#121212`, Muted `#5B6472`, Cream Navbar `#FFFBEE`, Mint Hero `#EAFBF2`, Aqua Feature `#E1FFFA`, Card Border `#E6EBF1`.
- **Brand & Actions:** Brand Orange `#E1671B` (hover `#C95A14`, tint `#FDEBDD`), Primary CTA & Active Nav Blue `#1148F5` (hover `#0B38C4`), Logo Navy `#1F2747`.
- **Outcomes & Data Viz:** Correct `#10B981`, Incorrect `#EF4444`, Unattempted `#64748B`, Sunk-Cost Trap Violet `#7C3AED` / Crimson `#DC2626`.
- **Rules:** Flat fills only (no gradients), no pulsing/glowing/looping CSS animations, and `#1148F5` blue reserved strictly for solid primary CTAs and the active nav link.

---

## Persistence & Verification

- **State Storage (`src/lib/storage.ts`):** Persists active tab, persona, onboarding choices, mission block checkmarks/flip-card ratings/checkpoint reveals, revision queue, and What-If slider cutoff under `localStorage` key `acadza_dost2_demo_v1` with defensive validation and fallback.
- **Dev Assertions (`src/lib/assertions.ts`):** Executed automatically on dev boot in `src/main.tsx`.
- **Unit Tests (`src/lib/__tests__/core.test.ts`):** Verifies all 6 daily duration budgets (including remainder ties), completeness of all 14 chapter records, Mock #14 trap & score constraints, `simulate(300).jump === 0`, `simulate(90).jump === 16` with `3` unlocked questions, percentile monotonicity, and `paceSeries` stall detection.

---

## Project File Map

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── theme.ts
    ├── types.ts
    ├── vite-env.d.ts
    ├── data/
    │   ├── chapters.ts
    │   ├── diagnostic.ts
    │   ├── dosts.ts
    │   └── mock14.ts
    ├── lib/
    │   ├── analytics.ts
    │   ├── assertions.ts
    │   ├── percentile.ts
    │   ├── personas.ts
    │   ├── plan.ts
    │   ├── storage.ts
    │   └── __tests__/
    │       └── core.test.ts
    └── components/
        ├── layout/
        │   ├── DemoContextBar.tsx
        │   └── Navbar.tsx
        ├── modals/
        │   ├── DostDrawer.tsx
        │   ├── GoldComparisonModal.tsx
        │   └── RevisionQueueDrawer.tsx
        ├── daily-mission/
        │   ├── DailyMissionTab.tsx
        │   ├── MissionDashboard.tsx
        │   └── OnboardingWizard.tsx
        ├── picking-power/
        │   ├── PacingGhostTimeline.tsx
        │   ├── PeerChallengeModal.tsx
        │   ├── PickingPowerScatter.tsx
        │   ├── PickingPowerTab.tsx
        │   ├── QuestionAutopsyPanel.tsx
        │   └── WhatIfSimulator.tsx
        └── shared/
            ├── AcadzaLogo.tsx
            ├── Heading.tsx
            ├── HeroDoodles.tsx
            ├── InfoTooltip.tsx
            └── Toast.tsx
```
