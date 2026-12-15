# Acadza DOST 2.0 — Product Concept

[![Live Demo](https://img.shields.io/badge/Live%20Demo-acadza--seven.vercel.app-E1671B?style=for-the-badge&logo=vercel&logoColor=white)](https://acadza-seven.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3-1148F5?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6%20Strict-1F2747?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-22C55E?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

> **Live Interactive Prototype:** **[https://acadza-seven.vercel.app/](https://acadza-seven.vercel.app/)**
>
> A 100% client-side founder-demo concept for **acadza.com** (Indian JEE/NEET EdTech). Matches live Acadza visual tokens (`#FFFBEE` cream nav, `#EAFBF2` mint bands, `#E1671B` accent orange, `#1148F5` CTA blue) while unifying the 7-DOST suite into two high-leverage student loops.

---

## High-Level Product Architecture

```mermaid
flowchart LR
    U["Aspirant / Founder Demo"] --> BAR["Demo Context Bar (Personas + Reset Demo)"]
    BAR --> NAV["Sticky Cream Navbar"]
    NAV -->|"Tab 1: Day-1 Activation"| M1["Daily Mission Module"]
    NAV -->|"Tab 2: D30 Retention"| M2["Picking Power Heatmap"]
    NAV -->|"Secondary Menu"| DOST["7-DOST Suite Drawer"]
    NAV -->|"Synced Badge"| RQ["Revision DOST Queue Drawer"]
    NAV -->|"Free Trial CTA"| GOLD["Free vs Gold Comparison Modal"]
    M1 <-->|"acadza_dost2_demo_v1"| LS[("localStorage Persistence")]
    M2 <-->|"acadza_dost2_demo_v1"| LS
```

---

## Workflow 1 — Daily Mission (`Onboarding → Adaptive Plan → Conversion`)

Targets **Day-1 Activation & Free-to-Paid Conversion**. Students complete a 3-minute diagnostic (or skip straight to a 90-min sample plan) to unlock an adaptive 3-block daily mission powered by deterministic 5-minute block allocation.

```mermaid
flowchart TD
    START(["Fresh Signup"]) -->|"Skip & Preview"| SAMPLE["Sample 90-Min Plan (1.5 hrs)"]
    START --> S1["Step 1: Exam Target + Budget Slider (1.0-3.5 hrs) + Tension"]
    S1 --> S2["Step 2: Pick 2-5 Backlog Chapters (14 Topics)"]
    S2 --> S3["Step 3: Timed 3-Q Pulse (Maths, Physics, Chemistry)"]
    S3 -->|"Accuracy + Speed"| TAG["Calibrated Baseline Chip"]
    TAG --> S4["Step 4: 0.8s Plan Generation Transition"]
    SAMPLE --> DASH["Today's Mission Dashboard"]
    S4 --> DASH

    DASH --> B1["Block 1 (20%): Warm-Up Recall - 1/3 Flip-Card Switcher"]
    DASH --> B2["Block 2 (45%): Backlog Crusher - Highest-Weightage Chapter"]
    DASH --> B3["Block 3 (35%): Active Recall Sprint - Sub-90s Timed Quiz"]
    DASH --> STRIP["7-Day De-Clutter Strip (Mon-Sun)"]

    B1 -->|"All 3 Cards Rated"| CHECK{"1+ Block Completed?"}
    B2 --> CHECK
    B3 --> CHECK
    CHECK -->|"Yes"| OFFER["Orange Conversion Card: Acadza Gold ₹5,899/yr"]
    OFFER --> MODAL["Free vs Gold Comparison Table"]
```

<details>
<summary><strong>Deep-Dive: Deterministic 5-Min Block Split, Chapter Map & Habit Loop</strong></summary>

- **Largest-Remainder Allocation (`computeBlockDurations` in `src/lib/plan.ts`):** Splits `totalMin = dailyHours * 60` (`60, 90, 120, 150, 180, 210`) into 5-minute units (`20%` Warm-Up / `45%` Backlog Crusher / `35%` Active Recall Sprint), resolving remainder ties in favor of **Backlog Crusher**:
  - `1.0 hr (60m)` → `10m` Warm-Up / `30m` Backlog / `20m` Sprint
  - `1.5 hrs (90m)` → `20m` Warm-Up / `40m` Backlog / `30m` Sprint
  - `2.0 hrs (120m)` → `25m` Warm-Up / `55m` Backlog / `40m` Sprint
  - `2.5 hrs (150m)` → `30m` Warm-Up / `70m` Backlog / `50m` Sprint
  - `3.0 hrs (180m)` → `35m` Warm-Up / `80m` Backlog / `65m` Sprint
  - `3.5 hrs (210m)` → `40m` Warm-Up / `95m` Backlog / `75m` Sprint
- **Warm-Up Card Switcher (`MissionDashboard.tsx`):** Shows 1 flip-card at a time with a compact `1 / 3` `Prev`/`Next` bar and status dots (`Confident ✓` green, `Revise Tomorrow` orange). Rating all 3 cards auto-completes Block 1.
- **Full 14-Chapter Content (`src/data/chapters.ts`):** Maths (`Definite Integration` ★, `Matrices & Determinants`, `Vectors & 3D`, `Permutations & Combinations`, `Conic Sections`), Physics (`Modern Physics` ★, `Rotational Motion`, `Electrostatics`, `Ray Optics`, `Current Electricity`), and Chemistry (`Chemical Bonding`, `Electrochemistry`, `GOC & Isomerism`, `Coordination Compounds`) — each with 2 flip-cards, 1 micro-lecture, 3 checkpoints, and 2 sprint questions.
- **Habit Loop:** `Day 1 Streak` + `1 Streak Freeze Available` with an accessible tooltip explaining burnout protection during school exams.

</details>

---

## Workflow 2 — Picking Power Heatmap (`Autopsy → What-If → 1v1 Duel`)

Targets **D30 Retention & Low-CAC Peer-Challenge Organic Growth**. Analyses JEE Main Mock #14 (`30` questions, `120`-mark scale, score `68/120`) to expose **4 Sunk-Cost Traps** (`13.9 min` burned) and quantify **+16 recoverable marks** at a `90s` skip discipline cutoff.

```mermaid
flowchart LR
    DATA[("Mock #14 Dataset (30 Qs / 120 Marks)")] --> KPI["4 KPI Cards: 68/120 | 46 PPI | 4 Traps | +16 Left"]
    DATA --> MATRIX["2x2 Matrix Scatter + 30-Tile Grid"]
    MATRIX -->|"Click Any Dot or Tile"| AUTOPSY["Question Autopsy Panel (Default: Q24)"]
    AUTOPSY -->|"Anshul Sir Insight"| QUEUE["Add / Remove in Revision DOST Queue"]
    DATA --> SIM["What-If Skip Simulator (60s-300s Slider)"]
    SIM -->|"Cutoff 90s: Frees 475s"| UNLOCK["Unlocks Q16 + Q8 + Q19 (68 to 84 Marks)"]
    UNLOCK -->|"Monotonic Lookup"| PCT["Percentile Lift: 97.8 to 98.9 %ile"]
    DATA --> GHOST["AIR-50 Ghost Pacing Timeline (Q6 Stall)"]
    GHOST --> DUEL["Private 1v1 Peer Challenge Link"]
```

### Interactive What-If Skip Discipline Flow

```mermaid
sequenceDiagram
    actor Student
    participant Slider as WhatIfSimulator (60s-300s)
    participant Engine as analytics.ts + percentile.ts
    participant Autopsy as QuestionAutopsyPanel

    Student->>Slider: Slides cutoff from 300s (As attempted) to 90s
    Slider->>Engine: simulate(MOCK_14_QUESTIONS, 90)
    Engine-->>Slider: Abandon 4 traps (Q6, Q9, Q24, Q29) = 475s freed
    Engine-->>Slider: Unlock easiest unattempted Q16 (130s) + Q8 (140s) + Q19 (150s)
    Engine-->>Slider: Projected 68 → 84 (+16 Marks) | 97.8 → 98.9 %ile
    Student->>Autopsy: Clicks unlocked chip (e.g. Q16 Electrochemistry)
    Autopsy-->>Student: Shows 3-bar time vs AIR-50 Ghost + Anshul Sir coaching
```

<details>
<summary><strong>Deep-Dive: Exact Trap Math, Picking Power Formula & Cutoffs</strong></summary>

- **4 Sunk-Cost Traps (`difficulty === 'Hard' && studentTimeSec > 180 && outcome <= 0`):**
  - `Q6` Rotational Motion (`200s`, `-1`, Ghost skipped at `46s`)
  - `Q9` Electrostatics (`185s`, `-1`, Ghost skipped at `39s`)
  - `Q24` Definite Integration (`260s`, `-1`, median `135s`, Ghost skipped at `42s`)
  - `Q29` Vectors & 3D (`190s`, `-1`, Ghost skipped at `51s`)
- **Picking Power Index (`pickingPowerIndex` in `src/lib/analytics.ts`):**
  - `55 × (Easy/Med Attempted ÷ Total Easy/Med) + 45 × (Hard ≤ 180s or Hit ÷ Total Hard) − 6 × Traps`, clamped `[0, 100]` → **`46 / 100`** (vs `100 / 100` for AIR-50 Ghost).
- **Simulator Cutoffs (`simulate(data, cutoffSec)`):**
  - `300s` (*As attempted*): `0s` freed, `0` unlocked → **`+0`** (`68/120`)
  - `180s`: `115s` freed, `0` unlocked → **`+4`** (`72/120`)
  - `120s`: `355s` freed, `2` unlocked (`Q16`, `Q8`) → **`+12`** (`80/120`)
  - `90s` (*recommended*): `475s` freed (`7.9 min`), `3` unlocked (`Q16`, `Q8`, `Q19`; `420s ≤ 475s`, `Q10` needs `580s`) → **`+16`** (`84/120`, `97.8 → 98.9 %ile`)
- **2×2 Matrix Details (`PickingPowerScatter.tsx`):** Filters by Subject, Outcome, and `Highlight Sunk-Cost Traps Only`; top-right `SUNK-COST TRAP ZONE` sits in the bottom-right of the shaded quadrant; static double-ring crimson halos mark traps; QID pills display on selected and hovered dots cleanly without overlap.

</details>

---

## How the 7 Existing DOST Tools Map into DOST 2.0

```mermaid
flowchart LR
    subgraph Preserved["Preserved 7-DOST Drawer (Secondary Menu)"]
        D1["1. Study Material DOST"]
        D2["2. Practice DOST"]
        D3["3. Formula Sheet DOST"]
        D4["4. Backlog Remover DOST"]
        D5["5. Revision DOST"]
        D6["6. Chanakya DOST"]
        D7["7. Speed Booster DOST"]
    end

    D3 -->|"Flip Cards"| DM1["Daily Mission: Warm-Up Recall"]
    D4 -->|"7-Day Ranking"| DM2["Daily Mission: Backlog Crusher"]
    D1 -->|"Micro-Lectures"| DM2
    D2 -->|"Chapter Drills"| DM3["Daily Mission: Recall Sprint"]
    D7 -->|"90s Timer"| DM3
    D6 -->|"Skip Discipline"| PP1["Picking Power Heatmap + Simulator"]
    D5 -->|"Spaced Queue"| PP2["Autopsy Queue + Navbar Badge"]
```

---

## Persona Presets & State Persistence Lifecycle

```mermaid
stateDiagram-v2
    [*] --> FreshSignup: Initial Load / Reset Demo
    FreshSignup --> Onboarding: Step 1 to 4 (1.5 hrs default)
    Onboarding --> MissionDashboard: Plan Generated or Skipped
    FreshSignup --> AaravPreset: Quick Persona → Aarav (Tab 1, 2.0 hrs, Block 1 Done)
    FreshSignup --> DiyaPreset: Quick Persona → Diya (Tab 2, 120s Cutoff, 3 Queued)
    MissionDashboard --> LocalStorage: Auto-saved (acadza_dost2_demo_v1)
    AaravPreset --> LocalStorage
    DiyaPreset --> LocalStorage
    LocalStorage --> FreshSignup: Reset Demo clears storage
```

---

## Quick Start & Verification

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Launches Vite dev server + runs startup assertions (`src/lib/assertions.ts`) |
| `npm run typecheck` | Strict TypeScript validation (`tsc --noEmit`) |
| `npm test` | Runs Vitest suite (`src/lib/__tests__/core.test.ts` — 6 assertion groups) |
| `npm run build` | Builds optimized production bundle into `dist/` |
| `npm run preview` | Previews production bundle locally |

<details>
<summary><strong>Design Tokens (`src/theme.ts`) & Complete Project File Map</strong></summary>

### Brand & Visualization Tokens (`src/theme.ts` → `tailwind.config.ts`)
- **Surfaces:** Canvas `#FCFCFC`, Body `#121212`, Muted `#5B6472`, Cream Navbar `#FFFBEE`, Mint Hero `#EAFBF2`, Aqua Card `#E1FFFA`, Border `#E6EBF1`.
- **Accents:** Brand Orange `#E1671B` (hover `#C95A14`, tint `#FDEBDD`), Primary CTA & Active Tab Blue `#1148F5` (hover `#0B38C4`), Logo Navy `#1F2747`.
- **Outcomes:** Correct `#10B981`, Incorrect `#EF4444`, Unattempted `#64748B`, Sunk-Cost Trap `#7C3AED` / `#DC2626`.
- **Strict Visual Rules:** Flat fills only (no gradients), no pulsing/glowing/looping CSS animations, and `#1148F5` restricted to solid primary CTAs and the active nav indicator.

### Folder Structure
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

</details>
