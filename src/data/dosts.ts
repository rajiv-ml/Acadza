export interface DostTool {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  dost2Role: string;
}

export const SEVEN_DOSTS: DostTool[] = [
  {
    id: 'study-material',
    name: 'Study Material DOST',
    shortTag: 'Concise Concept Modules',
    description: 'Crisp NCERT + JEE/NEET micro-lectures and solved illustrations stripped of textbook fluff.',
    dost2Role: 'Powers Backlog Crusher micro-lectures in Daily Mission.',
  },
  {
    id: 'practice',
    name: 'Practice DOST',
    shortTag: 'Adaptive PYQ & Drill Engine',
    description: 'Topic-tagged JEE/NEET problem sets calibrated to your exact accuracy band.',
    dost2Role: 'Supplies chapter-linked problems for Active Recall Sprints.',
  },
  {
    id: 'formula-sheet',
    name: 'Formula Sheet DOST',
    shortTag: 'High-Yield Recall Cards',
    description: 'One-glance formula decks with Anshul Sir memory hooks for instant exam-hall recall.',
    dost2Role: 'Drives your daily Warm-Up flip-cards and spaced revision.',
  },
  {
    id: 'backlog-remover',
    name: 'Backlog Remover DOST',
    shortTag: '7-Day De-Clutter Scheduler',
    description: 'Breaks piled-up Class 11/12 chapters into bite-sized high-weightage daily blocks.',
    dost2Role: 'Ranks and schedules your selected backlog chapters across Days 1–7.',
  },
  {
    id: 'revision',
    name: 'Revision DOST',
    shortTag: 'Error-Log Spaced Queue',
    description: 'Captures traps, conceptual misses, and flagged cards into a timed spaced-repetition queue.',
    dost2Role: 'Syncs flagged Heatmap autopsies & Warm-Up misses into your queue.',
  },
  {
    id: 'chanakya',
    name: 'Chanakya DOST',
    shortTag: 'Exam Strategy & Picking Power',
    description: 'Analyses question-selection instincts, skip discipline, and paper-attempting order.',
    dost2Role: 'Powers the Picking Power Heatmap & What-If Skip Simulator.',
  },
  {
    id: 'speed-booster',
    name: 'Speed Booster DOST',
    shortTag: '90-Second Sprint Timer',
    description: 'Timed micro-sprints that train your Clicking Power to lock easy marks under 90 seconds.',
    dost2Role: 'Runs your timed Active Recall Sprint with live pace targets.',
  },
];
