import { Chapter } from '../types';

export const PMDC_CHAPTERS: Chapter[] = [
  // ================= SUBJECT: BIOLOGY =================
  {
    id: 'bio-cell',
    subject: 'Biology',
    name: 'Cell Biology (Structure & Function)',
    weightage: 'High | 11% of Bio',
    keyTopics: [
      'Cell theory and modern techniques',
      'Eukaryotic vs prokaryotic cells',
      'Detailed structure/function of organelles (Mitochondria, Chloroplasts, Ribosomes, Golgi)',
      'Fluid Mosaic Model of cell membrane',
      'Lysosomes and cellular digestion anomalies'
    ],
    cheatSheetSummary: `• Mitochondria: Double-membraned power plant with outer membrane, cristae, and matrix containing 70S ribosomes and circular DNA.\n• Fluid Mosaic Model: Proposed by Singer & Nicolson (1972). Phospholipid bilayer acts as a fluid solvent; proteins float as a mosaic.\n• Ribosomes: Subunits in eukaryotes are 80S (60S + 40S), in prokaryotes 70S (50S + 30S).\n• Lysosomes: Contain hydrolytic acid hydrolase enzymes; deficiency leads to storage diseases like Tay-Sachs.`
  },
  {
    id: 'bio-molecules',
    subject: 'Biology',
    name: 'Biological Molecules',
    weightage: 'Medium | 9% of Bio',
    keyTopics: [
      'Structure, properties & classification of Carbohydrates (aldoses & ketoses)',
      'Amino acids structure and Peptide linkage',
      'Lipids (saturated, unsaturated, phospholipids)',
      'Nucleic Acids (DNA structure, RNA types)'
    ],
    cheatSheetSummary: `• Peptide Linkage: -CO-NH- bond formed between amino-group of one amino acid and carboxyl-group of another.\n• DNA Structure: Watson-Crick model. Two antiparallel strands with 10 base pairs per turn of 34Å (3.4 nm).\n• Phospholipids: Amphipathic molecules with a hydrophilic phosphate head and hydrophobic fatty acid tails.\n• Carbohydrates: Monosaccharides (formula (CH2O)n) are classified by carbon count: Trioses (3C), Pentoses (5C), Hexoses (6C).`
  },
  {
    id: 'bio-enzymes',
    subject: 'Biology',
    name: 'Enzymes',
    weightage: 'Medium | 8% of Bio',
    keyTopics: [
      'Mechanism of enzyme action (Lock & Key vs Induced Fit models)',
      'Factors affecting rate: temperature, pH, substrate concentration',
      'Inhibitors: Competitive (resembles substrate, binds active site) vs Non-competitive (binds allosteric site)'
    ],
    cheatSheetSummary: `• Lock & Key Model: Emil Fischer (1894) - Rigid active site.\n• Induced Fit Model: Koshland (1958) - Flexible active site modifying structure upon binding.\n• Competitive Inhibition: Vmax remains unchanged, Km increases (can override by increasing substrate).\n• Non-competitive Inhibition: Vmax decreases, Km remains unmodified.`
  },
  {
    id: 'bio-energetics',
    subject: 'Biology',
    name: 'Bioenergetics (Photosynthesis & Respiration)',
    weightage: 'High | 12% of Bio',
    keyTopics: [
      'Photosynthesis: Chlorophyll pigments, light-dependent reactions (Z-scheme), Calvin Cycle (carbon fixation)',
      'Cellular Respiration: Glycolysis (cytoplasm), Kreb\'s cycle (mitochondrion matrix), Oxidative Phosphorylation (cristae)'
    ],
    cheatSheetSummary: `• Glycolysis Yield: 2 Net ATP, 2 NADH, 2 Pyruvates (No oxygen needed).\n• Krebs Cycle Yield: 1 Acetyl-CoA yields 2 CO2, 3 NADH, 1 FADH2, 1 ATP (x2 per glucose).\n• Light Reaction (Z-Scheme): PS II (P680) operates first, absorbs light, splits water (photolysis) releasing O2.\n• Calvin Cycle (C3): Requires 18 ATP and 12 NADPH to manufacture 1 glucose molecule.`
  },
  {
    id: 'bio-coordination',
    subject: 'Biology',
    name: 'Coordination and Control',
    weightage: 'High | 15% of Bio',
    keyTopics: [
      'Nerve impulses: Resting membrane potential (-70mV) & Action potential (+30mV)',
      'Synaptic transmission (Neurotransmitters: Acetylcholine, Adrenaline)',
      'Endocrine System: Pituitary, Thyroid, Adrenal, Pancreas hormones and feedback loops'
    ],
    cheatSheetSummary: `• Resting Potential: Dominated by K+ efflux, Sodium-Potassium Pump (3 Na+ out, 2 K+ in).\n• Action Potential: Voltage-gated Na+ channels open (depolarization), followed by K+ outflow (repolarization).\n• Hormone Feedback: High levels of Thyroxine inhibit TSH secretion from anterior pituitary (negative feedback).`
  },

  // ================= SUBJECT: CHEMISTRY =================
  {
    id: 'chem-fundamental',
    subject: 'Chemistry',
    name: 'Fundamental Concepts (Stoichiometry)',
    weightage: 'High | 12% of Chem',
    keyTopics: [
      'Empirical and molecular formulas',
      'Concept of Mole, Avogadro\'s number (6.022 × 10^23)',
      'Stoichiometry: Limiting reactant, theoretical vs experimental yield'
    ],
    formulas: [
      'Moles = Mass (g) / Molar Mass (g/mol)',
      'Number of Particles = Moles × 6.022 × 10^23',
      'Percentage Yield = (Actual Yield / Theoretical Yield) × 100%'
    ],
    cheatSheetSummary: `• Limiting Reactant: The reactant that produces the minimum number of moles of product.\n• Empirical Formula: Simplest whole-number ratio of atoms. E.g., Glucose empirical is CH2O.\n• Molar Volume: 1 mole of any ideal gas at STP (0°C, 1 atm) occupies exactly 22.414 dm³ (liters).`
  },
  {
    id: 'chem-states',
    subject: 'Chemistry',
    name: 'States of Matter (Gases, Liquids, Solids)',
    weightage: 'Medium | 10% of Chem',
    keyTopics: [
      'Gas Laws: Boyle\'s, Charles\'s, Dalton\'s, Graham\'s',
      'Ideal Gas Equation (PV = nRT) & Kinetic Molecular Theory',
      'Intermolecular forces: Hydrogen bonding, dipole-dipole, London dispersion forces'
    ],
    formulas: [
      'PV = nRT (R = 0.0821 L·atm/mol·K = 8.314 J/mol·K)',
      'P1V1 = P2V2 (Boyle\'s Law at constant T)',
      'V1/T1 = V2/T2 (Charles\'s Law at constant P)'
    ],
    cheatSheetSummary: `• Graham\'s Law of Diffusion: Rate of diffusion is inversely proportional to the square root of molar mass.\n• Real Gases deviations: Occur at HIGH pressure and LOW temperature because molecular volume and attraction become significant.`
  },
  {
    id: 'chem-atomic',
    subject: 'Chemistry',
    name: 'Atomic Structure',
    weightage: 'High | 13% of Chem',
    keyTopics: [
      'Subatomic particles: Electron charge/mass, Bohr\'s atomic model',
      'Quantum numbers (n, l, m, s)',
      'Electronic configuration rules: Aufbau principle, Pauli exclusion principle, Hund\'s rule'
    ],
    formulas: [
      'Energy of Photon: E = hc / λ = hν (h = 6.626 × 10^-34 J·s)',
      'Radius of Orbit: r_n = 0.529 Å × (n² / Z)'
    ],
    cheatSheetSummary: `• Quantum Numbers: n (Principal) = orbit/shell; l (Azimuthal) = subshell shape [s=0, p=1, d=2, f=3]; m (Magnetic) = spatial orientation; s (Spin) = +1/2, -1/2.\n• Pauli Exclusion Rule: No two electrons in an atom can have the exact same set of four quantum numbers.`
  },
  {
    id: 'chem-organic',
    subject: 'Chemistry',
    name: 'Organic Chemistry Principles & Hydrocarbons',
    weightage: 'Very High | 20% of Chem',
    keyTopics: [
      'Functional groups identification and IUPAC nomenclature',
      'Isomerism: Structural vs Geometric (cis/trans)',
      'Alkanes (substitution), Alkenes (electrophilic addition), Alkynes (acidity)',
      'Benzene structure, stability (resonance energy 150.5 kJ/mol), and electrophilic substitution'
    ],
    cheatSheetSummary: `• Newman Projection & Isomers: Stereoisomers have identical formulas but different spatial layouts.\n• Markovnikov\'s Rule: Electrophilic addition of HX to unsymmetric alkenes puts H on the carbon with more hydrogens.\n• Benzene Nitration: Reagents: Concentrated HNO3 + H2SO4 at 50-60°C; Active Electrophile is Nitronium ion (NO2+).`
  },

  // ================= SUBJECT: PHYSICS =================
  {
    id: 'phys-motion',
    subject: 'Physics',
    name: 'Force and Motion',
    weightage: 'High | 15% of Phys',
    keyTopics: [
      'Displacement, velocity, acceleration, and Equations of uniform acceleration',
      'Newton\'s Laws of Motion and Linear Momentum',
      'Elastic and inelastic collisions in 1D & 2D',
      'Projectile Motion: Range, flight time, maximum height, trajectory'
    ],
    formulas: [
      'v_f = v_i + at  |  d = v_i·t + 1/2·at²  |  v_f² = v_i² + 2ad',
      'Momentum: p = m·v  |  Impulse: I = F·Δt = Δp',
      'Projectile Time of Flight: T = (2·v_i·sinθ) / g',
      'Projectile Max Height: H = (v_i²·sin²θ) / (2g)',
      'Projectile Range: R = (v_i²·sin(2θ)) / g (Max at θ = 45°)'
    ],
    cheatSheetSummary: `• Projectiles: Horizontal velocity (v_x = v_i·cosθ) remains constant throughout. Path is parabolic.\n• Momentum Conservation: Total momentum remains conserved in BOTH elastic and inelastic collisions. Kinetic energy is conserved ONLY in elastic collisions.`
  },
  {
    id: 'phys-work',
    subject: 'Physics',
    name: 'Work and Energy',
    weightage: 'Medium | 12% of Phys',
    keyTopics: [
      'Work done by constant & variable force',
      'Kinetic Energy (K.E) and Potential Energy (P.E) theorem',
      'Conservative vs Non-conservative forces',
      'Power definitions and Escape Velocity'
    ],
    formulas: [
      'Work: W = F·d·cosθ',
      'Kinetic Energy: K.E = 1/2·m·v²  |  Potential Energy: P.E = m·g·h',
      'Power: P = W / t = F·v',
      'Escape Velocity: v_esc = √(2GM / R) = √(2gR)'
    ],
    cheatSheetSummary: `• Work-Energy Principle: Work done equals change in Kinetic Energy.\n• Conservative Forces: Work done is path-independent (Gravity, Electrostatic, Spring). Friction is non-conservative.\n• 1 Horsepower (hp) = 746 Watts.`
  },
  {
    id: 'phys-electricity',
    subject: 'Physics',
    name: 'Electrostatics & Current Electricity',
    weightage: 'High | 18% of Phys',
    keyTopics: [
      'Coulomb\'s Law and electric field parameters',
      'Capacitance and energy stored in dielectric capacitors',
      'Ohm\'s Law, resistivity, temperature coefficient of resistance',
      'Kirchhoff\'s Rules (Loop and Junction rule)'
    ],
    formulas: [
      'Coulomb\'s Law: F = k·q1·q2 / r²',
      'Electric Field: E = F / q = V / d',
      'Capacitor Energy: U = 1/2·C·V² = 1/2·Q·V',
      'Ohm\'s Law: V = I·R  |  Resistivity: R = ρ·L / A',
      'Power: P = I²·R = V² / R = VI'
    ],
    cheatSheetSummary: `• Kirchhoff\'s 1st Rule (Junction): Sum of currents meeting is zero (Conservation of Charge).\n• Kirchhoff\'s 2nd Rule (Loop): Net voltage change around a closed loop is zero (Conservation of Energy).\n• Resistivity increases linearly with temperature in conductors, but decreases in semiconductors.`
  },

  // ================= SUBJECT: ENGLISH =================
  {
    id: 'eng-grammar',
    subject: 'English',
    name: 'Grammar Essentials (SVA & Part of Speech)',
    weightage: 'High | 40% of Eng',
    keyTopics: [
      'Subject-Verb Agreement rules (singular/plural, collective nouns)',
      'Prepositions usage and pronoun reference errors',
      'Correct tense identification and conditional clauses'
    ],
    cheatSheetSummary: `• Subject-Verb Agreement: Words joined by "along with", "as well as" do not alter singular subject. Collective nouns take singular verbs if acting as a unit.\n• Prepositions: Use "between" for two objects, "among" for more than two.\n• Conditionals: Type 1 (If+Present -> Will+Verb), Type 2 (If+Past -> Would+Verb), Type 3 (If+Past-Perfect -> Would-have+Past Participle).`
  },
  {
    id: 'eng-vocabulary',
    subject: 'English',
    name: 'MDCAT Sentence Corrections & Vocabulary',
    weightage: 'High | 60% of Eng',
    keyTopics: [
      'Standard sentence completion strategies',
      'Identification of misplaced modifiers and parallel structures',
      'High-yield MDCAT vocabulary, synonyms, and antonyms'
    ],
    cheatSheetSummary: `• Parallel Structure: Ensure items in a series match patterns (e.g. "likes swimming, running, and cycling" - NOT "and to cycle").\n• Misplaced Modifier: Place modifying phrase directly next to noun it modifies. Incorrect: "Walking down the street, the leaf fell on John."\n• Synonyms to remember: Anomalous (irregular), Capricious (unstable), Transient (temporary), Diligent (hardworking).`
  },

  // ================= SUBJECT: LOGICAL REASONING =================
  {
    id: 'lr-reasoning',
    subject: 'Logical Reasoning',
    name: 'Logical Deductions, Codings & Series',
    weightage: 'Varies | 100% of LR',
    keyTopics: [
      'Critical thinking and argument validity',
      'Number and symbol series identification',
      'Logical problem-solving and courses of action based on premise'
    ],
    cheatSheetSummary: `• Critical Reasoning: Identify the absolute premise (base facts) and the conclusion. Assumption is the unstated link.\n• Logical Problems: Map relations graphically. E.g., setting up a timeline or circular family tree representation.\n• Coding Patterns: Map alphabet positions (A=1, B=2..., Z=26) and check for shifts or symmetric reflections (A-Z, B-Y).`
  }
];
