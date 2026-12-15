import { Subject } from '../types';

export interface DiagnosticQuestion {
  id: string;
  subject: Subject;
  chapter: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  targetSec: number;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-maths',
    subject: 'Maths',
    chapter: 'Definite Integration',
    prompt: 'Evaluate I = ∫₀^π (x · sin x) / (1 + cos²x) dx.',
    options: ['π² / 4', 'π² / 2', 'π / 2', 'π² / 8'],
    correctIndex: 0,
    explanation:
      'Apply King’s Property f(a + b − x) to cancel x: 2I = π ∫₀^π sin x / (1 + cos²x) dx = π [arctan(cos x)]₁⁻¹ = π²/2 ⇒ I = π²/4.',
    targetSec: 45,
  },
  {
    id: 'diag-physics',
    subject: 'Physics',
    chapter: 'Modern Physics',
    prompt:
      'When light of wavelength λ falls on a metal, stopping potential is V₀. At wavelength 2λ, stopping potential becomes V₀/4. What is the threshold wavelength λ₀?',
    options: ['2.5λ', '3λ', '4λ', '5λ'],
    correctIndex: 1,
    explanation:
      'Using eV₀ = hc/λ − hc/λ₀ and eV₀/4 = hc/(2λ) − hc/λ₀, multiply the second equation by 4 and equate: hc/λ − hc/λ₀ = 2hc/λ − 4hc/λ₀ ⇒ 3/λ₀ = 1/λ ⇒ λ₀ = 3λ.',
    targetSec: 45,
  },
  {
    id: 'diag-chemistry',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding',
    prompt: 'Which pair of species has identical bond order AND both are paramagnetic?',
    options: ['O₂²⁻ and B₂', 'O₂⁺ and NO', 'N₂⁺ and CO', 'O₂ and NO⁺'],
    correctIndex: 1,
    explanation:
      'Both O₂⁺ and NO have 15 electrons (isoelectronic), giving bond order 2.5 and 1 unpaired π* electron, so both are paramagnetic.',
    targetSec: 35,
  },
];
