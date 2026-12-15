import { ChapterContent, ChapterName, Subject } from '../types';

export const CHAPTER_GROUPS: { subject: Subject; chapters: ChapterName[] }[] = [
  {
    subject: 'Maths',
    chapters: [
      'Definite Integration',
      'Matrices & Determinants',
      'Vectors & 3D',
      'Permutations & Combinations',
      'Conic Sections',
    ],
  },
  {
    subject: 'Physics',
    chapters: [
      'Rotational Motion',
      'Electrostatics',
      'Modern Physics',
      'Ray Optics',
      'Current Electricity',
    ],
  },
  {
    subject: 'Chemistry',
    chapters: [
      'Chemical Bonding',
      'Electrochemistry',
      'GOC & Isomerism',
      'Coordination Compounds',
    ],
  },
];

export const CHAPTER_CONTENT_MAP: Record<ChapterName, ChapterContent> = {
  'Definite Integration': {
    chapter: 'Definite Integration',
    subject: 'Maths',
    isHighWeightage: true,
    weightageRank: 14,
    flipCards: [
      {
        id: 'di-fc-1',
        prompt: "King's Property for symmetric & trigonometric limits",
        formula: '∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx',
        anshulTip: 'Whenever you see an extra x in the numerator with sin/cos, apply King first and add both equations.',
      },
      {
        id: 'di-fc-2',
        prompt: 'Newton–Leibniz differentiation under integral sign',
        formula: 'd/dx [∫_{g(x)}^{h(x)} f(t) dt] = f(h(x))·h′(x) − f(g(x))·g′(x)',
        anshulTip: 'Always check if the inner limit is a function of x before differentiating—never forget the chain rule h′(x)!',
      },
    ],
    microLecture: {
      title: "Definite Integration — King's Property & Bounds • 14m 20s",
      duration: '14m 20s',
      keyTakeaways: [
        'Spot Queen & King transforms in under 15 seconds to turn awkward integrands into unit denominators.',
        'Split modulus and greatest-integer [x] integrands strictly at integer/sign-change points.',
        'Use odd/even symmetry around the midpoint (a + b)/2 before attempting substitution.',
      ],
    },
    checkpoints: [
      {
        id: 'di-cp-1',
        question: 'Evaluate ∫₋₂² (x³ cos x + 3) dx.',
        hint: 'Check odd vs even components on [−a, a].',
        answer: '12 (since x³ cos x is odd, its integral over [−2, 2] vanishes, leaving ∫₋₂² 3 dx = 12).',
      },
      {
        id: 'di-cp-2',
        question: 'Evaluate ∫₀^π x / (1 + sin x) dx using King’s Property.',
        hint: 'Add I + I after substituting x → π − x.',
        answer: 'π (2I = π ∫₀^π dx/(1+sin x) = π ∫₀^π (1−sin x)/cos²x dx = 2π ⇒ I = π).',
      },
      {
        id: 'di-cp-3',
        question: 'Find ∫₀² |x − 1| dx geometrically.',
        hint: 'Plot two symmetric right triangles of base 1 and height 1.',
        answer: '1 (area of two triangles: 1/2 + 1/2 = 1).',
      },
    ],
    sprintQuestions: [
      {
        id: 'di-sp-1',
        question: 'Evaluate I = ∫₀^(π/2) √(sin x) / (√(sin x) + √(cos x)) dx.',
        options: ['π / 2', 'π / 4', 'π / 8', '1'],
        correctIndex: 1,
        explanation: 'Using King’s Property x → π/2 − x swaps √(sin x) and √(cos x), giving 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
        targetSec: 45,
      },
      {
        id: 'di-sp-2',
        question: 'Find d/dx [∫_{x²}^{x³} ln(t) dt] evaluated at x = e.',
        options: ['9e² − 4e', '3e² − 2e', '6e² − 2e', '9e² − 2e'],
        correctIndex: 0,
        explanation: 'By Newton–Leibniz rule: ln(x³)·(3x²) − ln(x²)·(2x) = 9x² ln x − 4x ln x. At x = e, ln e = 1 ⇒ 9e² − 4e.',
        targetSec: 60,
      },
    ],
  },

  'Matrices & Determinants': {
    chapter: 'Matrices & Determinants',
    subject: 'Maths',
    isHighWeightage: false,
    weightageRank: 7,
    flipCards: [
      {
        id: 'md-fc-1',
        prompt: 'Determinant of Adjoint of order n',
        formula: '|adj(A)| = |A|ⁿ⁻¹  and  adj(adj(A)) = |A|ⁿ⁻² · A',
        anshulTip: 'Memorize the power n−1 carefully; in 3×3 JEE problems, |adj(kA)| = (k³|A|)² = k⁶|A|²!',
      },
      {
        id: 'md-fc-2',
        prompt: 'Cayley–Hamilton Theorem shortcut',
        formula: 'Every square matrix satisfies its own characteristic equation |A − λI| = 0',
        anshulTip: 'When asked for A³ or A⁻¹ from a quadratic relation, never compute powers directly—reduce via A².',
      },
    ],
    microLecture: {
      title: 'Matrices & Determinants — Adjoint Identities & Linear Systems • 12m 40s',
      duration: '12m 40s',
      keyTakeaways: [
        'Track scalar factors out of determinants by raising k to the matrix order n: |kA| = kⁿ|A|.',
        'Use Cramer’s rule conditions (Δ = 0, Δ₁ = Δ₂ = Δ₃ = 0) with parallel-plane checks for infinite vs no solution.',
        'Convert symmetric/skew-symmetric powers instantly using Aᵀ = ±A.',
      ],
    },
    checkpoints: [
      {
        id: 'md-cp-1',
        question: 'If A is a 3×3 skew-symmetric matrix, what is |A|?',
        hint: 'Take determinant of Aᵀ = −A.',
        answer: '0 (since |Aᵀ| = |−A| = (−1)³|A| = −|A| ⇒ 2|A| = 0).',
      },
      {
        id: 'md-cp-2',
        question: 'If |A| = 3 for a 3×3 matrix, find |3 · A⁻¹|.',
        hint: 'Pull out scalar 3³ first.',
        answer: '9 (3³ × 1/3 = 27/3 = 9).',
      },
      {
        id: 'md-cp-3',
        question: 'When does AX = B (B ≠ O) have infinitely many solutions?',
        hint: 'Check determinant Δ and cofactor determinants.',
        answer: 'Only when Δ = 0, Δ₁ = Δ₂ = Δ₃ = 0, and the planes are not parallel/inconsistent.',
      },
    ],
    sprintQuestions: [
      {
        id: 'md-sp-1',
        question: 'If A is a 3×3 matrix with |A| = 4, find |adj(2A)|.',
        options: ['64', '256', '512', '1024'],
        correctIndex: 3,
        explanation: '|2A| = 2³|A| = 8 × 4 = 32. For a 3×3 matrix, |adj(2A)| = |2A|² = 32² = 1024.',
        targetSec: 50,
      },
      {
        id: 'md-sp-2',
        question: 'A 3×3 matrix satisfies A² − 3A + 2I = O and |A| = 4. What is the trace of A?',
        options: ['3', '4', '5', '6'],
        correctIndex: 2,
        explanation: 'Eigenvalues satisfy λ² − 3λ + 2 = 0 ⇒ λ ∈ {1, 2}. Since |A| = λ₁λ₂λ₃ = 4, eigenvalues are 2, 2, 1 ⇒ Tr(A) = 2 + 2 + 1 = 5.',
        targetSec: 65,
      },
    ],
  },

  'Vectors & 3D': {
    chapter: 'Vectors & 3D',
    subject: 'Maths',
    isHighWeightage: false,
    weightageRank: 11,
    flipCards: [
      {
        id: 'v3-fc-1',
        prompt: 'Lagrange’s Vector Identity & Dot/Cross relation',
        formula: '|a × b|² + (a · b)² = |a|²|b|²',
        anshulTip: 'Whenever both |a × b| and a · b appear in one problem, square and add—angles cancel instantly!',
      },
      {
        id: 'v3-fc-2',
        prompt: 'Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂',
        formula: 'd = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|',
        anshulTip: 'Check if b₁ ∥ b₂ first! If parallel, switch to |(a₂ − a₁) × b| / |b| to avoid 0/0.',
      },
    ],
    microLecture: {
      title: 'Vectors & 3D — Skew Lines, Foot of Perpendicular & Triple Products • 13m 15s',
      duration: '13m 15s',
      keyTakeaways: [
        'Use Vector Triple Product a × (b × c) = (a·c)b − (a·b)c ("1-3-2 minus 1-2-3").',
        'Write any point on a 3D line parametrically (x₁+lt, y₁+mt, z₁+nt) to find foot of perpendicular in 30s.',
        'Coplanarity of 4 points reduces to scalar triple product [AB AC AD] = 0.',
      ],
    },
    checkpoints: [
      {
        id: 'v3-cp-1',
        question: 'Find the projection of vector 2i + 3j + k on i + 2j + 2k.',
        hint: 'Projection of a on b is (a · b) / |b|.',
        answer: '10 / 3 ((2 + 6 + 2) / √(1 + 4 + 4) = 10/3).',
      },
      {
        id: 'v3-cp-2',
        question: 'What is the value of [a b c] if two vectors are collinear?',
        hint: 'Think of parallelepiped volume.',
        answer: '0 (collinear vectors flatten the parallelepiped to zero volume).',
      },
      {
        id: 'v3-cp-3',
        question: 'Distance of point (2, −1, 3) from the z-axis?',
        hint: 'z-coordinate doesn’t contribute to distance from the z-axis.',
        answer: '√5 (√(2² + (−1)²) = √5).',
      },
    ],
    sprintQuestions: [
      {
        id: 'v3-sp-1',
        question: 'If |a| = 3, |b| = 4 and |a + b| = 5, find |a − b|.',
        options: ['3', '4', '5', '7'],
        correctIndex: 2,
        explanation: 'Use parallelogram law: |a+b|² + |a−b|² = 2(|a|² + |b|²) ⇒ 25 + |a−b|² = 50 ⇒ |a−b| = 5.',
        targetSec: 40,
      },
      {
        id: 'v3-sp-2',
        question: 'Find the value of (a × b) · c when a = i + j, b = j + k, c = k + i.',
        options: ['0', '1', '2', '4'],
        correctIndex: 2,
        explanation: 'Determinant of rows [1,1,0], [0,1,1], [1,0,1] = 1(1−0) − 1(0−1) + 0 = 2.',
        targetSec: 55,
      },
    ],
  },

  'Permutations & Combinations': {
    chapter: 'Permutations & Combinations',
    subject: 'Maths',
    isHighWeightage: false,
    weightageRank: 1,
    flipCards: [
      {
        id: 'pc-fc-1',
        prompt: 'Beggar’s Method (identical objects into distinct boxes)',
        formula: 'Non-negative: ⁿ⁺ʳ⁻¹Cᵣ₋₁  |  Positive (≥1 each): ⁿ⁻¹Cᵣ₋₁',
        anshulTip: 'Verify whether objects are identical or distinct before writing n+r−1Cr−1; half of P&C errors happen here.',
      },
      {
        id: 'pc-fc-2',
        prompt: 'Derangement count Dₙ (no object in its original spot)',
        formula: 'D₃ = 2,  D₄ = 9,  D₅ = 44  (Dₙ = n! Σ (−1)ᵏ / k!)',
        anshulTip: 'Keep D₃ = 2, D₄ = 9, D₅ = 44 on your fingertips—saves 90 seconds on JEE Main matching questions.',
      },
    ],
    microLecture: {
      title: 'P&C — Gap Method, Grouping & Distribution Models • 15m 10s',
      duration: '15m 10s',
      keyTakeaways: [
        'Use the Gap Method for "no two together" and Tie-Together Method for "always together".',
        'Translate multinomial equations x₁ + x₂ + x₃ = n into identical-ball distributions.',
        'Include zero-handling carefully in digit-formation problems (leading digit ≠ 0).',
      ],
    },
    checkpoints: [
      {
        id: 'pc-cp-1',
        question: 'In how many ways can 4 letters be placed into 4 addressed envelopes so NONE goes in the right envelope?',
        hint: 'Recall D₄.',
        answer: '9 ways (D₄ = 9).',
      },
      {
        id: 'pc-cp-2',
        question: 'Number of diagonals in a regular decagon (10 sides)?',
        hint: 'ⁿC₂ − n.',
        answer: '35 (¹⁰C₂ − 10 = 45 − 10 = 35).',
      },
      {
        id: 'pc-cp-3',
        question: 'Ways to seat 6 people around a circular table if 2 particular people refuse to sit together?',
        hint: 'Total circular arrangements minus tied-together arrangements.',
        answer: '72 (5! − 4!·2! = 120 − 48 = 72).',
      },
    ],
    sprintQuestions: [
      {
        id: 'pc-sp-1',
        question: 'In how many ways can 5 identical balls be placed in 3 distinct boxes so that no box remains empty?',
        options: ['6', '10', '15', '21'],
        correctIndex: 0,
        explanation: 'Positive integer solutions to x₁ + x₂ + x₃ = 5: ⁵⁻¹C₃₋₁ = ⁴C₂ = 6.',
        targetSec: 40,
      },
      {
        id: 'pc-sp-2',
        question: 'How many 4-digit numbers greater than 4000 can be formed using digits {1, 2, 3, 4, 5} without repetition?',
        options: ['24', '36', '48', '60'],
        correctIndex: 2,
        explanation: 'Thousands place ∈ {4, 5} (2 choices). Remaining 3 places filled from 4 remaining digits in 4×3×2 = 24 ways ⇒ 2 × 24 = 48.',
        targetSec: 50,
      },
    ],
  },

  'Conic Sections': {
    chapter: 'Conic Sections',
    subject: 'Maths',
    isHighWeightage: false,
    weightageRank: 4,
    flipCards: [
      {
        id: 'cs-fc-1',
        prompt: 'Focal chord property of parabola y² = 4ax',
        formula: 't₁ · t₂ = −1  and  length = a(t + 1/t)²',
        anshulTip: 'Length of focal chord is always ≥ 4a (minimum is the latus rectum itself!).',
      },
      {
        id: 'cs-fc-2',
        prompt: 'Condition for y = mx + c to touch ellipse x²/a² + y²/b² = 1',
        formula: 'c² = a²m² + b²  (Hyperbola: c² = a²m² − b²)',
        anshulTip: 'Memorize ellipse (+) vs hyperbola (−) tangent conditions together; sign flips save huge algebra.',
      },
    ],
    microLecture: {
      title: 'Conic Sections — Tangent Families & Eccentricity Shortcuts • 16m 00s',
      duration: '16m 00s',
      keyTakeaways: [
        'Use T = 0 for tangent at a point and S₁ = T² for pair of tangents from an external point.',
        'Director circle of ellipse x²/a² + y²/b² = 1 is simply x² + y² = a² + b².',
        'For any point on an ellipse, sum of focal distances PS + PS′ = 2a.',
      ],
    },
    checkpoints: [
      {
        id: 'cs-cp-1',
        question: 'Find the equation of the director circle of x²/16 + y²/9 = 1.',
        hint: 'x² + y² = a² + b².',
        answer: 'x² + y² = 25 (16 + 9 = 25).',
      },
      {
        id: 'cs-cp-2',
        question: 'What is the eccentricity of a rectangular hyperbola x² − y² = a²?',
        hint: 'b = a in e = √(1 + b²/a²).',
        answer: '√2.',
      },
      {
        id: 'cs-cp-3',
        question: 'Distance between foci of ellipse x²/25 + y²/9 = 1?',
        hint: '2ae where ae = √(a² − b²).',
        answer: '8 (ae = √(25 − 9) = 4 ⇒ 2ae = 8).',
      },
    ],
    sprintQuestions: [
      {
        id: 'cs-sp-1',
        question: 'What is the eccentricity of the ellipse 9x² + 25y² = 225?',
        options: ['3 / 5', '4 / 5', '3 / 4', '2 / 5'],
        correctIndex: 1,
        explanation: 'Standard form: x²/25 + y²/9 = 1 ⇒ a² = 25, b² = 9 ⇒ e = √(1 − 9/25) = 4/5.',
        targetSec: 45,
      },
      {
        id: 'cs-sp-2',
        question: 'Find the length of the focal chord of y² = 8x if one endpoint has parameter t₁ = 2.',
        options: ['8', '10', '12.5', '16'],
        correctIndex: 2,
        explanation: 'Here 4a = 8 ⇒ a = 2. Focal chord length = a(t₁ + 1/t₁)² = 2(2 + 0.5)² = 2 × 6.25 = 12.5.',
        targetSec: 55,
      },
    ],
  },

  'Rotational Motion': {
    chapter: 'Rotational Motion',
    subject: 'Physics',
    isHighWeightage: false,
    weightageRank: 3,
    flipCards: [
      {
        id: 'rm-fc-1',
        prompt: 'Rolling Kinetic Energy split (pure rolling without slipping)',
        formula: 'K_total = ½ mv² (1 + I / mR²)',
        anshulTip: 'Compare β = 1 + I/(mR²): Ring = 2, Cylinder/Disc = 3/2, Hollow Sphere = 5/3, Solid Sphere = 7/5.',
      },
      {
        id: 'rm-fc-2',
        prompt: 'Angular impulse & Instantaneous Axis of Rotation (IAOR)',
        formula: 'L = I_cm ω + m (r_cm × v_cm)   |   a_roll = g sin θ / (1 + I/mR²)',
        anshulTip: 'If net external torque about the hinge/contact point is zero, conserve L about THAT point—not CM!',
      },
    ],
    microLecture: {
      title: 'Rotational Motion — Pure Rolling & Angular Momentum Tricks • 15m 45s',
      duration: '15m 45s',
      keyTakeaways: [
        'Use the β-factor shortcut (1 + k²/R²) for incline acceleration, speed, and KE fraction in seconds.',
        'Apply parallel axis theorem I = I_cm + Md² only from the center of mass axis!',
        'Identify pure rolling friction direction by checking tendency of contact point slip.',
      ],
    },
    checkpoints: [
      {
        id: 'rm-cp-1',
        question: 'A solid sphere rolls down a 30° incline without slipping. Find its acceleration.',
        hint: 'a = g sin θ / (1 + 2/5).',
        answer: '(5/14)g (g · 0.5 / (7/5) = 5g/14).',
      },
      {
        id: 'rm-cp-2',
        question: 'Moment of inertia of a thin rod (M, L) about an axis through one end perpendicular to its length?',
        hint: 'I_cm + M(L/2)².',
        answer: 'ML² / 3 (ML²/12 + ML²/4 = ML²/3).',
      },
      {
        id: 'rm-cp-3',
        question: 'Between a ring and solid cylinder of same mass & radius released down an incline, which wins?',
        hint: 'Smaller k²/R² means larger acceleration.',
        answer: 'Solid cylinder (k²/R² = 0.5 < 1 for ring).',
      },
    ],
    sprintQuestions: [
      {
        id: 'rm-sp-1',
        question: 'For a solid cylinder rolling without slipping, what fraction of its total kinetic energy is translational?',
        options: ['1 / 2', '2 / 3', '3 / 5', '5 / 7'],
        correctIndex: 1,
        explanation: 'For a solid cylinder, I/(mR²) = 1/2. Fraction K_trans / K_total = 1 / (1 + 1/2) = 2/3.',
        targetSec: 45,
      },
      {
        id: 'rm-sp-2',
        question: 'A uniform rod of mass M and length L is hinged at one end and released from rest horizontally. Find its initial angular acceleration.',
        options: ['g / L', '3g / (2L)', '2g / (3L)', '3g / L'],
        correctIndex: 1,
        explanation: 'τ = Mg(L/2) = Iα = (ML²/3)α ⇒ α = 3g / (2L).',
        targetSec: 55,
      },
    ],
  },

  'Electrostatics': {
    chapter: 'Electrostatics',
    subject: 'Physics',
    isHighWeightage: false,
    weightageRank: 12,
    flipCards: [
      {
        id: 'es-fc-1',
        prompt: 'Electric dipole field on axial vs equatorial line (r ≫ d)',
        formula: 'E_axial = 2kp / r³   |   E_eq = kp / r³   (opposite to p)',
        anshulTip: 'E_axial is exactly double E_eq and parallel to p; equatorial is antiparallel to p.',
      },
      {
        id: 'es-fc-2',
        prompt: 'Electrostatic pressure on charged conductor surface',
        formula: 'P = σ² / (2ε₀) = ½ ε₀ E²',
        anshulTip: 'Treat every charged soap bubble stability problem by balancing 4T/r + P_atm vs internal pressure + σ²/(2ε₀).',
      },
    ],
    microLecture: {
      title: 'Electrostatics — Gauss Law Symmetry & Capacitor Redistribution • 14m 50s',
      duration: '14m 50s',
      keyTakeaways: [
        'Use solid-angle flux Φ = (q / 2ε₀)(1 − cos θ) for circular discs and cones.',
        'For concentric conducting shells, solve potential from outside in and charge redistribution from inside out.',
        'When connecting two charged capacitors, compute common potential V_c = (C₁V₁ + C₂V₂)/(C₁ + C₂) and heat loss ½[C₁C₂/(C₁+C₂)](V₁−V₂)².',
      ],
    },
    checkpoints: [
      {
        id: 'es-cp-1',
        question: 'Flux passing through one face of a cube when charge q sits at its center?',
        hint: 'Divide total flux equally across 6 symmetric faces.',
        answer: 'q / (6ε₀).',
      },
      {
        id: 'es-cp-2',
        question: 'Electric field inside a uniformly charged hollow sphere at r < R?',
        hint: 'Enclosed charge inside Gaussian sphere is zero.',
        answer: 'Zero (potential remains constant at kQ/R).',
      },
      {
        id: 'es-cp-3',
        question: 'Work done in rotating dipole p from stable (0°) to unstable (180°) equilibrium in uniform E?',
        hint: 'W = pE(cos θ₁ − cos θ₂).',
        answer: '2pE (pE(1 − (−1)) = 2pE).',
      },
    ],
    sprintQuestions: [
      {
        id: 'es-sp-1',
        question: 'Charges +4q and −q are fixed at x = 0 and x = d. At which x-coordinate is the net electric field zero?',
        options: ['x = d/2', 'x = 2d/3', 'x = 2d', 'x = 3d'],
        correctIndex: 2,
        explanation: 'Zero-field point lies outside, closer to smaller magnitude (−q). Set 4q/x² = q/(x−d)² ⇒ 2/x = 1/(x−d) ⇒ x = 2d.',
        targetSec: 50,
      },
      {
        id: 'es-sp-2',
        question: 'Find the electrostatic energy stored in a 4 μF capacitor charged to 100 V.',
        options: ['10 mJ', '20 mJ', '40 mJ', '80 mJ'],
        correctIndex: 1,
        explanation: 'U = ½ C V² = 0.5 × 4×10⁻⁶ × 100² = 0.02 J = 20 mJ.',
        targetSec: 35,
      },
    ],
  },

  'Modern Physics': {
    chapter: 'Modern Physics',
    subject: 'Physics',
    isHighWeightage: true,
    weightageRank: 13,
    flipCards: [
      {
        id: 'mp-fc-1',
        prompt: '12400 eV·Å shortcut for photon energy & photoelectric effect',
        formula: 'E (in eV) ≈ 12400 / λ(Å)   |   K_max = E − φ = eV₀',
        anshulTip: 'Never multiply h × c in SI units unless forced—12400 / λ(Å) gives eV in 5 seconds flat.',
      },
      {
        id: 'mp-fc-2',
        prompt: 'De Broglie wavelength & Hydrogen transition lines',
        formula: 'λ = h / √(2mqV)   |   Number of lines from level n = n(n − 1) / 2',
        anshulTip: 'Check whether the electron drops to ground state (n(n−1)/2) or an intermediate level n₁ ((n₂−n₁)(n₂−n₁+1)/2).',
      },
    ],
    microLecture: {
      title: 'Modern Physics — High-ROI Photoelectric, Bohr & Nuclear Formulas • 11m 30s',
      duration: '11m 30s',
      keyTakeaways: [
        'Modern Physics averages 3–4 direct formula questions per JEE Main shift—never skip it late in the paper.',
        'In nuclear binding energy problems, Q-value = Δ(BE_products) − Δ(BE_reactants).',
        'Radius of nth Bohr orbit scales as n²/Z and velocity scales as Z/n.',
      ],
    },
    checkpoints: [
      {
        id: 'mp-cp-1',
        question: 'Energy of the first excited state (n = 2) of a Hydrogen atom?',
        hint: 'Eₙ = −13.6 / n² eV.',
        answer: '−3.4 eV (−13.6 / 4 = −3.4 eV).',
      },
      {
        id: 'mp-cp-2',
        question: 'Maximum number of spectral emission lines when H-atoms de-excite from n = 4 to n = 1?',
        hint: 'n(n − 1) / 2.',
        answer: '6 lines (4 × 3 / 2 = 6).',
      },
      {
        id: 'mp-cp-3',
        question: 'If nuclear mass number increases 8-fold, how does nuclear radius R change?',
        hint: 'R = R₀ A^(1/3).',
        answer: 'Doubles (8^(1/3) = 2).',
      },
    ],
    sprintQuestions: [
      {
        id: 'mp-sp-1',
        question: 'A proton and an α-particle are accelerated from rest through the same potential difference V. Find the ratio λ_p / λ_α of their de Broglie wavelengths.',
        options: ['2', '2√2', '4', '√2'],
        correctIndex: 1,
        explanation: 'λ = h/√(2mqV). Since m_α = 4m_p and q_α = 2q_p, λ_p / λ_α = √((4×2)/1) = √8 = 2√2.',
        targetSec: 45,
      },
      {
        id: 'mp-sp-2',
        question: 'The activity of a radioactive sample drops to 1/16 of its initial value in 20 days. What is its half-life?',
        options: ['4 days', '5 days', '10 days', '2.5 days'],
        correctIndex: 1,
        explanation: '1/16 = (1/2)⁴ ⇒ 4 half-lives elapsed in 20 days ⇒ T₁/₂ = 20 / 4 = 5 days.',
        targetSec: 35,
      },
    ],
  },

  'Ray Optics': {
    chapter: 'Ray Optics',
    subject: 'Physics',
    isHighWeightage: false,
    weightageRank: 2,
    flipCards: [
      {
        id: 'ro-fc-1',
        prompt: 'Lens Maker’s Formula & Power in combination',
        formula: '1/f = (μ_rel − 1)(1/R₁ − 1/R₂)   |   P_eq = P₁ + P₂ − d·P₁P₂',
        anshulTip: 'Always substitute signs for R₁, R₂ at the very end using light-direction = positive.',
      },
      {
        id: 'ro-fc-2',
        prompt: 'Prism minimum deviation condition',
        formula: 'μ = sin((A + δ_m)/2) / sin(A/2)   and   r₁ = r₂ = A/2',
        anshulTip: 'At minimum deviation, the ray inside the prism runs parallel to the base in an isosceles/equilateral prism.',
      },
    ],
    microLecture: {
      title: 'Ray Optics — Sign Conventions, Lens Cutting & Silvered Mirrors • 14m 05s',
      duration: '14m 05s',
      keyTakeaways: [
        'For a silvered lens, use P_eq = 2P_lens + P_mirror and recall P_mirror = −1/f_mirror.',
        'Apparent depth shift Δt = t(1 − 1/μ) is independent of observer distance for normal incidence.',
        'Condition for no emergence from prism: A > 2C (where sin C = 1/μ).',
      ],
    },
    checkpoints: [
      {
        id: 'ro-cp-1',
        question: 'What happens to focal length of a convex glass lens (μ=1.5) when immersed in water (μ=4/3)?',
        hint: 'Compare (μ_g/1 − 1) vs (μ_g/μ_w − 1).',
        answer: 'Increases 4× ((1.5−1) = 0.5 vs (9/8 − 1) = 1/8 ⇒ f_w = 4 f_air).',
      },
      {
        id: 'ro-cp-2',
        question: 'If an equiconvex lens of focal length f is cut into two plano-convex halves perpendicular to principal axis, new focal length of each half?',
        hint: 'One surface becomes plane (R₂ = ∞).',
        answer: '2f (power halves, so focal length doubles).',
      },
      {
        id: 'ro-cp-3',
        question: 'Critical angle for a medium of refractive index √2 into air?',
        hint: 'sin C = 1/μ.',
        answer: '45° (sin C = 1/√2).',
      },
    ],
    sprintQuestions: [
      {
        id: 'ro-sp-1',
        question: 'An equiconvex lens of refractive index 1.5 has radii of curvature 20 cm each. Find its focal length in air.',
        options: ['+10 cm', '+20 cm', '+40 cm', '−20 cm'],
        correctIndex: 1,
        explanation: '1/f = (1.5 − 1)(1/20 − (−1/20)) = 0.5 × (2/20) = 1/20 ⇒ f = +20 cm.',
        targetSec: 40,
      },
      {
        id: 'ro-sp-2',
        question: 'An equilateral glass prism has refractive index √2. Find its angle of minimum deviation.',
        options: ['15°', '30°', '45°', '60°'],
        correctIndex: 1,
        explanation: '√2 = sin((60° + δ_m)/2) / sin 30° ⇒ sin((60° + δ_m)/2) = √2/2 = sin 45° ⇒ 60° + δ_m = 90° ⇒ δ_m = 30°.',
        targetSec: 50,
      },
    ],
  },

  'Current Electricity': {
    chapter: 'Current Electricity',
    subject: 'Physics',
    isHighWeightage: false,
    weightageRank: 8,
    flipCards: [
      {
        id: 'ce-fc-1',
        prompt: 'Maximum Power Transfer & Cell Grouping',
        formula: 'P_max = E² / (4r) at R = r   |   E_eq = (Σ Eᵢ/rᵢ) / (Σ 1/rᵢ)',
        anshulTip: 'Parallel-cell formula E_eq = (E₁/r₁ + E₂/r₂)/(1/r₁ + 1/r₂) solves almost every multi-battery JEE circuit without KVL loops.',
      },
      {
        id: 'ce-fc-2',
        prompt: 'Wire stretching resistance scaling (constant volume)',
        formula: 'R ∝ L² ∝ 1/A² ∝ 1/r⁴',
        anshulTip: 'For small stretch ΔL/L ≤ 5%, ΔR/R ≈ 2 ΔL/L; for large stretches (e.g. 2× length), use R_new = n² R_old!',
      },
    ],
    microLecture: {
      title: 'Current Electricity — Nodal Analysis, Bridges & Meters • 13m 30s',
      duration: '13m 30s',
      keyTakeaways: [
        'Assign 0 V to one bottom node and apply nodal KCL to kill 2-loop circuits in half the time.',
        'Check Wheatstone balance P/Q = R/S before writing any loop equations.',
        'Convert galvanometer to ammeter via parallel shunt S = I_g G / (I − I_g).',
      ],
    },
    checkpoints: [
      {
        id: 'ce-cp-1',
        question: 'A wire of resistance 10 Ω is stretched to double its length at constant volume. New resistance?',
        hint: 'R_new = n² R_old.',
        answer: '40 Ω (2² × 10 = 40 Ω).',
      },
      {
        id: 'ce-cp-2',
        question: 'Drift velocity v_d relation with current density J?',
        hint: 'I = n e A v_d.',
        answer: 'v_d = J / (n e).',
      },
      {
        id: 'ce-cp-3',
        question: 'If R₁ = 6 Ω and R₂ = 3 Ω are in parallel across 12 V, what current flows through 6 Ω?',
        hint: 'I₁ = V / R₁ directly.',
        answer: '2 A (12 / 6 = 2 A).',
      },
    ],
    sprintQuestions: [
      {
        id: 'ce-sp-1',
        question: 'A uniform wire of resistance 12 Ω is bent into an equilateral triangle. Find the equivalent resistance between any two vertices.',
        options: ['4 Ω', '8/3 Ω', '6 Ω', '12/5 Ω'],
        correctIndex: 1,
        explanation: 'Each side has 4 Ω. Between two vertices, one 4 Ω side is in parallel with two sides in series (8 Ω): R_eq = (4 × 8)/(4 + 8) = 8/3 Ω.',
        targetSec: 45,
      },
      {
        id: 'ce-sp-2',
        question: 'A cell of EMF 12 V and internal resistance 1 Ω feeds an external resistor R. What is the maximum power deliverable to R?',
        options: ['18 W', '24 W', '36 W', '72 W'],
        correctIndex: 2,
        explanation: 'Maximum power occurs at R = r = 1 Ω: P_max = E² / (4r) = 144 / 4 = 36 W.',
        targetSec: 40,
      },
    ],
  },

  'Chemical Bonding': {
    chapter: 'Chemical Bonding',
    subject: 'Chemistry',
    isHighWeightage: false,
    weightageRank: 10,
    flipCards: [
      {
        id: 'cb-fc-1',
        prompt: 'Steric Number & VSEPR Geometry quick formula',
        formula: 'SN = ½ (Valence e⁻ on central atom + Monovalent atoms − Charge)',
        anshulTip: 'Count only H, F, Cl, Br, I as monovalent; ignore divalent O/S when applying the shortcut!',
      },
      {
        id: 'cb-fc-2',
        prompt: 'MOT Bond Order & Magnetic shortcut (14 e⁻ peak)',
        formula: '14 e⁻ → BO = 3.0  |  ±1 e⁻ → −0.5 BO  (Exception: CO⁺ has BO = 3.5)',
        anshulTip: '10 e⁻ (B₂) and 16 e⁻ (O₂) are paramagnetic; 14 e⁻ (N₂, CO, NO⁺) is diamagnetic.',
      },
    ],
    microLecture: {
      title: 'Chemical Bonding — VSEPR, MOT & Fajan’s Rules • 12m 15s',
      duration: '12m 15s',
      keyTakeaways: [
        'Use Bent’s Rule: lone pairs prefer equatorial positions in TBP (sp³d) and higher s-character orbitals.',
        'Remember Drago’s rule for PH₃, AsH₃, H₂S: almost pure p-orbitals bond (~90° bond angles).',
        'Check dipole cancellation by symmetry before declaring a molecule polar.',
      ],
    },
    checkpoints: [
      {
        id: 'cb-cp-1',
        question: 'What is the shape and hybridisation of SF₄?',
        hint: 'SN = 5 with 4 bond pairs and 1 lone pair.',
        answer: 'See-saw shape, sp³d hybridisation (1 equatorial lone pair).',
      },
      {
        id: 'cb-cp-2',
        question: 'Order of covalent character among LiCl, NaCl, KCl, RbCl?',
        hint: 'Smaller cation = higher polarising power (Fajan’s rule).',
        answer: 'LiCl > NaCl > KCl > RbCl.',
      },
      {
        id: 'cb-cp-3',
        question: 'Why is the dipole moment of NF₃ smaller than NH₃?',
        hint: 'Check direction of N–F vs N–H dipoles relative to the lone pair.',
        answer: 'In NF₃, three N–F bond dipoles oppose the lone-pair dipole, whereas in NH₃ they add up.',
      },
    ],
    sprintQuestions: [
      {
        id: 'cb-sp-1',
        question: 'What are the hybridisation and geometry of XeF₄?',
        options: [
          'sp³, Tetrahedral',
          'sp³d, See-saw',
          'sp³d², Square Planar',
          'sp³d², Octahedral',
        ],
        correctIndex: 2,
        explanation: 'SN = ½(8 + 4) = 6 (4 bond pairs + 2 lone pairs). Lone pairs occupy axial positions, giving Square Planar geometry with sp³d² hybridisation.',
        targetSec: 35,
      },
      {
        id: 'cb-sp-2',
        question: 'How many lone pairs reside on the central iodine atom in I₃⁻?',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'SN = ½(7 + 2 + 1) = 5. With 2 terminal I atoms, the central I has 5 − 2 = 3 lone pairs (linear shape).',
        targetSec: 35,
      },
    ],
  },

  'Electrochemistry': {
    chapter: 'Electrochemistry',
    subject: 'Chemistry',
    isHighWeightage: false,
    weightageRank: 5,
    flipCards: [
      {
        id: 'ec-fc-1',
        prompt: 'Nernst Equation at 298 K & Gibbs link',
        formula: 'E_cell = E°_cell − (0.0591 / n) log₁₀ Q   |   ΔG° = −n F E°_cell',
        anshulTip: 'Never add E° values directly when combining two half-reactions—always convert to ΔG° = −nFE° first!',
      },
      {
        id: 'ec-fc-2',
        prompt: 'Kohlrausch’s Law & Molar Conductivity dilution trend',
        formula: 'Λ°_m(AₓBᵧ) = x λ°(Aʸ⁺) + y λ°(Bˣ⁻)   |   κ decreases, Λ_m increases on dilution',
        anshulTip: 'Specific conductivity κ drops on dilution (fewer ions per mL), while molar conductivity Λ_m rises.',
      },
    ],
    microLecture: {
      title: 'Electrochemistry — Nernst Shortcuts & Conductance Curves • 13m 50s',
      duration: '13m 50s',
      keyTakeaways: [
        'At equilibrium E_cell = 0, so E°_cell = (0.0591 / n) log K_eq at 298 K.',
        'Predict electrolysis products using standard reduction potential ladder + water overpotential.',
        'Use 1 Faraday = 96500 C = 1 equivalent deposited at electrode.',
      ],
    },
    checkpoints: [
      {
        id: 'ec-cp-1',
        question: 'What happens to ΔG° if E°_cell > 0?',
        hint: 'ΔG° = −nFE°_cell.',
        answer: 'ΔG° < 0 (spontaneous forward cell reaction).',
      },
      {
        id: 'ec-cp-2',
        question: 'How does Λ_m vary with √c for a strong electrolyte (Debye–Hückel–Onsager)?',
        hint: 'Λ_m = Λ°_m − A√c.',
        answer: 'Decreases linearly with √c (straight line with negative slope −A).',
      },
      {
        id: 'ec-cp-3',
        question: 'Value of E_cell when anode and cathode concentrations become equal in a concentration cell?',
        hint: 'E°_cell = 0 and Q = 1.',
        answer: '0 V (log 1 = 0).',
      },
    ],
    sprintQuestions: [
      {
        id: 'ec-sp-1',
        question: 'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, find E°_cell for Zn | Zn²⁺ || Cu²⁺ | Cu.',
        options: ['0.42 V', '−0.42 V', '1.10 V', '−1.10 V'],
        correctIndex: 2,
        explanation: 'E°_cell = E°_cathode − E°_anode = +0.34 − (−0.76) = +1.10 V.',
        targetSec: 30,
      },
      {
        id: 'ec-sp-2',
        question: 'How many Faradays of charge are required to deposit 1 mole of Al from molten Al₂O₃?',
        options: ['1 F', '2 F', '3 F', '6 F'],
        correctIndex: 2,
        explanation: 'Al³⁺ + 3e⁻ → Al requires 3 moles of electrons per mole of Al = 3 F.',
        targetSec: 30,
      },
    ],
  },

  'GOC & Isomerism': {
    chapter: 'GOC & Isomerism',
    subject: 'Chemistry',
    isHighWeightage: false,
    weightageRank: 6,
    flipCards: [
      {
        id: 'goc-fc-1',
        prompt: 'Degree of Unsaturation (DU / IHD)',
        formula: 'DU = (C + 1) − (H + X − N) / 2',
        anshulTip: 'Ignore oxygen/sulfur while calculating DU; every ring or π-bond adds +1 to DU.',
      },
      {
        id: 'goc-fc-2',
        prompt: 'Aromaticity & Carbocation stability hierarchy',
        formula: 'Aromatic (4n+2 π e⁻, planar) > Resonance > Hyperconjugation > Inductive',
        anshulTip: 'Check SIR (Steric Inhibition of Resonance) & Ortho-effect in substituted benzoic acids and anilines.',
      },
    ],
    microLecture: {
      title: 'GOC & Isomerism — Electronic Effects, Acid-Base & Stereocenters • 14m 40s',
      duration: '14m 40s',
      keyTakeaways: [
        'Compare conjugate base stability first for any acidity question; compare conjugate acid for basicity.',
        'In aqueous medium, basicity of ethylamines follows 2° > 3° > 1° > NH₃ (methylamines: 2° > 1° > 3° > NH₃).',
        'A meso compound has chiral centers AND a plane/center of symmetry, making it optically inactive.',
      ],
    },
    checkpoints: [
      {
        id: 'goc-cp-1',
        question: 'Why is cyclopentadienyl anion aromatic?',
        hint: 'Count conjugated π electrons including the lone pair.',
        answer: 'It is cyclic, planar, fully conjugated, and has 6 π electrons (4n + 2 for n = 1).',
      },
      {
        id: 'goc-cp-2',
        question: 'Which is more acidic: o-nitrophenol or p-nitrophenol?',
        hint: 'Consider intramolecular H-bonding in the ortho isomer.',
        answer: 'p-nitrophenol (intramolecular H-bonding in o-nitrophenol holds back the H⁺).',
      },
      {
        id: 'goc-cp-3',
        question: 'Calculate the Degree of Unsaturation for C₆H₅NO₂.',
        hint: '(C + 1) − (H − N)/2.',
        answer: '5 ((6 + 1) − (5 − 1)/2 = 7 − 2 = 5: benzene ring (4) + NO₂ double bond (1)).',
      },
    ],
    sprintQuestions: [
      {
        id: 'goc-sp-1',
        question: 'How many total structural isomers exist for molecular formula C₄H₁₀O (alcohols + ethers)?',
        options: ['5', '6', '7', '8'],
        correctIndex: 2,
        explanation: '4 alcohols (butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol) + 3 ethers (diethyl, methyl propyl, methyl isopropyl) = 7.',
        targetSec: 50,
      },
      {
        id: 'goc-sp-2',
        question: 'Arrange in decreasing order of acidic strength: (I) Phenol, (II) p-Nitrophenol, (III) p-Cresol, (IV) Ethanol.',
        options: [
          'II > I > III > IV',
          'I > II > III > IV',
          'II > III > I > IV',
          'IV > II > I > III',
        ],
        correctIndex: 0,
        explanation: '−NO₂ (−M, −I) boosts acidity strongly, −CH₃ (+H, +I) lowers phenol acidity, and aliphatic ethanol is weakest: II > I > III > IV.',
        targetSec: 40,
      },
    ],
  },

  'Coordination Compounds': {
    chapter: 'Coordination Compounds',
    subject: 'Chemistry',
    isHighWeightage: false,
    weightageRank: 9,
    flipCards: [
      {
        id: 'cc-fc-1',
        prompt: 'Crystal Field Splitting (Δ_o vs Δ_t) & Pairing Energy',
        formula: 'Δ_t = (4/9) Δ_o   |   Strong-field ligands (Δ_o > P) pair in t₂g first',
        anshulTip: 'Keep spectrochemical ends sharp: Weak = I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O | Strong = NH₃ < en < NO₂⁻ < CN⁻ < CO.',
      },
      {
        id: 'cc-fc-2',
        prompt: 'Spin-only magnetic moment & Isomer counts',
        formula: 'μ = √(n(n + 2)) BM   (n = unpaired e⁻)',
        anshulTip: 'Shortcut: μ integer part equals n! So 1.73 BM ⇒ n=1, 2.83 BM ⇒ n=2, 3.87 BM ⇒ n=3, 4.90 BM ⇒ n=4, 5.92 BM ⇒ n=5.',
      },
    ],
    microLecture: {
      title: 'Coordination Compounds — CFT, Hybridisation & Stereoisomers • 12m 50s',
      duration: '12m 50s',
      keyTakeaways: [
        '4d and 5d transition metals ALWAYS form low-spin (inner orbital) complexes even with weak ligands.',
        'Check Ma₂b₂c₂ and M(AA)₂b₂ for optical isomerism (cis is optically active; trans is meso/inactive).',
        'Square planar [Ma₂b₂] shows 2 geometrical isomers (cis/trans) and NO optical isomerism.',
      ],
    },
    checkpoints: [
      {
        id: 'cc-cp-1',
        question: 'How many geometrical isomers exist for [Pt(NH₃)₂Cl₂]?',
        hint: 'Square planar Ma₂b₂ type.',
        answer: '2 (cis-platin and trans-platin).',
      },
      {
        id: 'cc-cp-2',
        question: 'Hybridisation and magnetic nature of [Ni(CN)₄]²⁻ vs [NiCl₄]²⁻?',
        hint: 'Ni²⁺ is d⁸; CN⁻ pairs up d⁸ electrons while Cl⁻ does not.',
        answer: '[Ni(CN)₄]²⁻ is dsp² (square planar, diamagnetic); [NiCl₄]²⁻ is sp³ (tetrahedral, paramagnetic with 2 unpaired e⁻).',
      },
      {
        id: 'cc-cp-3',
        question: 'CFSE of high-spin d⁵ octahedral complex?',
        hint: 't₂g³ e_g² has 3(−0.4) + 2(+0.6).',
        answer: '0 Δ_o (−1.2 + 1.2 = 0).',
      },
    ],
    sprintQuestions: [
      {
        id: 'cc-sp-1',
        question: 'What is the spin-only magnetic moment of [Fe(CN)₆]⁴⁻?',
        options: ['0 BM', '1.73 BM', '2.83 BM', '4.90 BM'],
        correctIndex: 0,
        explanation: 'Fe²⁺ is 3d⁶. CN⁻ is a strong-field ligand causing pairing: t₂g⁶ e_g⁰ ⇒ 0 unpaired electrons ⇒ μ = 0 BM.',
        targetSec: 35,
      },
      {
        id: 'cc-sp-2',
        question: 'In [Co(NH₃)₅Cl]Cl₂, what are the primary and secondary valencies of Cobalt?',
        options: [
          'Primary = 2, Secondary = 5',
          'Primary = 3, Secondary = 6',
          'Primary = 2, Secondary = 6',
          'Primary = 3, Secondary = 5',
        ],
        correctIndex: 1,
        explanation: 'Oxidation state of Co is +3 (Primary valency = 3); coordination number from 5 NH₃ + 1 Cl⁻ inside bracket is 6 (Secondary valency = 6).',
        targetSec: 35,
      },
    ],
  },
};

export function getHighestWeightageChapter(chapters: ChapterName[]): ChapterName {
  if (chapters.length === 0) return 'Definite Integration';
  return [...chapters].sort(
    (a, b) => CHAPTER_CONTENT_MAP[b].weightageRank - CHAPTER_CONTENT_MAP[a].weightageRank
  )[0];
}
