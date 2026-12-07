import { MockQuestion } from '../types/curriculum';

const AR_OPTIONS = [
  'Both A and R are true, and R is the correct explanation of A.',
  'Both A and R are true, but R is NOT the correct explanation of A.',
  'A is true, but R is false.',
  'A is false, but R is true.',
];

export const SCIENCE_BOARD_PAPER: MockQuestion[] = [
  // ============================================================================
  // SECTION A — BIOLOGY (Q1–Q16 · 30 Marks)
  // 9×1M (7 MCQs + 2 A-R) + 3×2M VSA + 2×3M SA + 1×4M Case-Based + 1×5M LA
  // ============================================================================
  {
    id: 'sci-q1',
    questionNumber: 1,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 5: Life Processes',
    prompt:
      'During the photosynthesis starch test on a potted plant kept inside a sealed bell jar with a watch-glass containing KOH, the leaf fails to turn blue-black with iodine because KOH:',
    options: [
      'Destroys chlorophyll pigments',
      'Absorbs carbon dioxide inside the bell jar',
      'Blocks sunlight penetration',
      'Prevents stomatal transpiration',
    ],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'NCERT Activity 5.2 Principle',
        marksAwarded: '1 Mark',
        detail: 'Potassium hydroxide (KOH) absorbs CO₂ inside the bell jar; without CO₂, photosynthesis cannot synthesise starch.',
      },
    ],
    keyValuePoints: ['KOH absorbs CO₂', 'No starch synthesis'],
  },
  {
    id: 'sci-q2',
    questionNumber: 2,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 5: Life Processes',
    prompt:
      'Which blood vessel brings oxygenated blood from the lungs directly into the left atrium of the human heart?',
    options: ['Aorta', 'Vena cava', 'Pulmonary artery', 'Pulmonary vein'],
    correctOptionIndex: 3,
    stepByStepSolution: [
      {
        stepLabel: 'Double Circulation Pathway',
        marksAwarded: '1 Mark',
        detail: 'Pulmonary vein carries oxygenated blood from lungs to the left atrium.',
      },
    ],
    keyValuePoints: ['Pulmonary vein → Left atrium'],
  },
  {
    id: 'sci-q3',
    questionNumber: 3,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 6: Control and Coordination',
    prompt:
      'A person recovering from a head injury struggles to walk in a straight line and balance on one foot, though their memory and speech remain intact. Which brain region is most likely affected?',
    options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Pons'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Hindbrain Function',
        marksAwarded: '1 Mark',
        detail: 'Cerebellum coordinates posture, equilibrium, and precision of voluntary actions.',
      },
    ],
    keyValuePoints: ['Cerebellum = posture & balance'],
  },
  {
    id: 'sci-q4',
    questionNumber: 4,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 7: How do Organisms Reproduce?',
    prompt:
      'In a flowering plant, after fertilisation, the ovule and ovary develop respectively into:',
    options: ['Fruit and Seed', 'Seed and Fruit', 'Zygote and Pollen', 'Plumule and Radicle'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Post-Fertilisation Fate',
        marksAwarded: '1 Mark',
        detail: 'Ovule develops a tough coat and becomes the seed; ovary ripens into the fruit.',
      },
    ],
    keyValuePoints: ['Ovule → Seed', 'Ovary → Fruit'],
  },
  {
    id: 'sci-q5',
    questionNumber: 5,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Topper Indirect',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 8: Heredity',
    prompt:
      'In Mendel’s dihybrid cross (RrYy × RrYy), out of 320 F₂ seeds obtained, how many seeds are expected to be wrinkled and yellow?',
    options: ['20', '60', '180', '90'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: '9:3:3:1 Ratio Calculation',
        marksAwarded: '1 Mark',
        detail: 'Fraction of wrinkled-yellow seeds = 3/16; (3/16) × 320 = 60 seeds.',
      },
    ],
    keyValuePoints: ['3/16 of 320 = 60'],
  },
  {
    id: 'sci-q6',
    questionNumber: 6,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 9: Our Environment',
    prompt:
      'In a food chain Grass → Deer → Lion, if 10,000 J of energy is available at the producer (Grass) level, how much energy reaches the Lion?',
    options: ['1,000 J', '100 J', '10 J', '1 J'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Lindeman’s 10% Law',
        marksAwarded: '1 Mark',
        detail: 'Grass (10,000 J) → Deer (1,000 J) → Lion (100 J).',
      },
    ],
    keyValuePoints: ['10% transfer per trophic step'],
  },
  {
    id: 'sci-q7',
    questionNumber: 7,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 5: Life Processes',
    prompt:
      'If hydrochloric acid is absent in the human stomach, which digestive enzyme fails to get an acidic medium for protein breakdown?',
    options: ['Salivary amylase', 'Pepsin', 'Trypsin', 'Lipase'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Gastric Digestion Medium',
        marksAwarded: '1 Mark',
        detail: 'HCl creates the acidic medium required to activate pepsin for protein digestion.',
      },
    ],
    keyValuePoints: ['HCl activates Pepsin'],
  },
  {
    id: 'sci-q8',
    questionNumber: 8,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'Assertion-Reason',
    chapterOrText: 'Ch. 7: How do Organisms Reproduce?',
    assertion: 'Assertion (A): Human testes are located outside the abdominal cavity in the scrotum.',
    reason: 'Reason (R): Sperm formation requires a temperature 2–3°C lower than normal body temperature.',
    prompt: 'Select the correct option for the Assertion and Reason:',
    options: AR_OPTIONS,
    correctOptionIndex: 0,
    stepByStepSolution: [
      {
        stepLabel: 'Assertion-Reason Logic',
        marksAwarded: '1 Mark',
        detail: 'Both A and R are true, and R correctly explains why scrotal thermoregulation is required.',
      },
    ],
    keyValuePoints: ['Option A'],
  },
  {
    id: 'sci-q9',
    questionNumber: 9,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'Assertion-Reason',
    chapterOrText: 'Ch. 9: Our Environment',
    assertion:
      'Assertion (A): Concentrations of DDT are found to be highest in fish-eating birds at the top of a pond food chain.',
    reason: 'Reason (R): DDT is biodegradable and gets broken down rapidly by decomposers.',
    prompt: 'Select the correct option for the Assertion and Reason:',
    options: AR_OPTIONS,
    correctOptionIndex: 2,
    stepByStepSolution: [
      {
        stepLabel: 'Assertion-Reason Logic',
        marksAwarded: '1 Mark',
        detail: 'A is true (biological magnification), whereas R is false because DDT is non-biodegradable.',
      },
    ],
    keyValuePoints: ['Option C (A true, R false)'],
  },
  {
    id: 'sci-q10',
    questionNumber: 10,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 2,
    difficulty: 'Standard Board',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 5: Life Processes',
    prompt:
      'Why is the rate of breathing in aquatic organisms much faster than in terrestrial organisms? Name the respiratory pigment in humans.',
    stepByStepSolution: [
      {
        stepLabel: 'Dissolved O₂ Comparison',
        marksAwarded: '1 Mark',
        detail:
          'Amount of dissolved oxygen in water is fairly low compared to atmospheric air (~21%), so aquatic animals breathe faster to absorb sufficient O₂.',
      },
      {
        stepLabel: 'Human Pigment',
        marksAwarded: '1 Mark',
        detail: 'Haemoglobin (present in red blood corpuscles) has high affinity for oxygen.',
      },
    ],
    keyValuePoints: ['Low dissolved O₂ in water', 'Haemoglobin'],
  },
  {
    id: 'sci-q11',
    questionNumber: 11,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 2,
    difficulty: 'Competency / HOTS',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 6: Control and Coordination',
    prompt:
      'How do shoots of a potted plant bend toward sunlight coming through a window? Name the plant hormone involved.',
    internalChoicePrompt:
      'OR: Differentiate between nastic folding in Mimosa pudica and directional tendril coiling in pea plants.',
    stepByStepSolution: [
      {
        stepLabel: 'Hormone & Diffusion',
        marksAwarded: '1 Mark',
        detail:
          'Auxin is synthesised at the shoot tip and diffuses toward the shaded side of the stem when unilateral light falls on it.',
      },
      {
        stepLabel: 'Differential Cell Growth',
        marksAwarded: '1 Mark',
        detail:
          'Higher auxin concentration stimulates shaded-side cells to elongate faster than lit cells, bending the stem toward light (positive phototropism).',
      },
    ],
    keyValuePoints: ['Auxin', 'Shaded-side elongation', 'Phototropism'],
  },
  {
    id: 'sci-q12',
    questionNumber: 12,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 2,
    difficulty: 'Standard Board',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 9: Our Environment',
    prompt:
      'Why does a natural pond not require regular manual cleaning whereas a home aquarium must be cleaned periodically?',
    stepByStepSolution: [
      {
        stepLabel: 'Natural Decomposers',
        marksAwarded: '1 Mark',
        detail:
          'A pond is a self-sustaining natural ecosystem containing bacteria and fungi (decomposers) that break down organic wastes.',
      },
      {
        stepLabel: 'Artificial Aquarium Limitation',
        marksAwarded: '1 Mark',
        detail:
          'An aquarium is an incomplete artificial ecosystem lacking natural decomposers and nutrient recycling, so toxic wastes accumulate.',
      },
    ],
    keyValuePoints: ['Decomposers present in pond', 'Artificial ecosystem lacks self-cleaning'],
  },
  {
    id: 'sci-q13',
    questionNumber: 13,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 3,
    difficulty: 'Competency / HOTS',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 5: Life Processes',
    prompt:
      'Explain the three pathways of glucose breakdown in living cells. Why do athletes experience muscle cramps during a sudden sprint?',
    stepByStepSolution: [
      {
        stepLabel: 'Cytoplasm Step',
        marksAwarded: '0.5 Mark',
        detail: 'Glucose (6-carbon) breaks down into Pyruvate (3-carbon) in the cytoplasm.',
      },
      {
        stepLabel: 'Three Pathways',
        marksAwarded: '1.5 Marks',
        detail:
          '(1) Yeast anaerobic: Ethanol + CO₂ + Energy; (2) Muscle O₂-shortage: Lactic acid + Energy; (3) Mitochondria aerobic: CO₂ + H₂O + High Energy.',
      },
      {
        stepLabel: 'Cramp Cause',
        marksAwarded: '1 Mark',
        detail: 'Accumulation of lactic acid in oxygen-starved skeletal muscles causes painful cramps.',
      },
    ],
    keyValuePoints: ['Pyruvate (3C)', 'Ethanol / Lactic acid / CO₂+H₂O', 'Lactic acid cramps'],
  },
  {
    id: 'sci-q14',
    questionNumber: 14,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 3,
    difficulty: 'Standard Board',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 8: Heredity',
    prompt:
      'In humans, explain why the biological sex of a child is genetically determined by the father and not the mother. Represent the inheritance with a cross.',
    internalChoicePrompt:
      'OR: Differentiate between dominant and recessive traits using Mendel’s monohybrid F₁ and F₂ pea cross results (TT × tt).',
    stepByStepSolution: [
      {
        stepLabel: 'Parental Chromosomes',
        marksAwarded: '1 Mark',
        detail: 'Mother is XX (all ova carry X); Father is XY (50% sperm carry X, 50% carry Y).',
      },
      {
        stepLabel: 'Fertilisation Outcome',
        marksAwarded: '1 Mark',
        detail: 'X-sperm + X-ovum → XX (Girl); Y-sperm + X-ovum → XY (Boy).',
      },
      {
        stepLabel: '50:50 Conclusion',
        marksAwarded: '1 Mark',
        detail: 'Probability of girl or boy is equal (50%) and depends solely on the chromosome inherited from the father.',
      },
    ],
    keyValuePoints: ['Mother XX', 'Father XY', '50% probability'],
  },
  {
    id: 'sci-q15',
    questionNumber: 15,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 4,
    difficulty: 'Competency / HOTS',
    questionType: 'Case-Based (4M)',
    chapterOrText: 'Ch. 5 & 6: Biology Case Study (Kidney Filtration & Hormones)',
    passageOrContext:
      'A clinical report of two patients shows: Patient A has glucose appearing in urine along with elevated blood sugar levels. Patient B suffers acute kidney failure and requires artificial haemodialysis where blood passes through selectively permeable cellophane tubes immersed in dialysing fluid.',
    prompt:
      '(a) [1M] Name the hormone deficient in Patient A and the endocrine gland secreting it. (b) [1M] Name the basic filtration unit of a human kidney. (c) [2M] How is artificial haemodialysis different from a healthy nephron regarding tubular reabsorption?',
    internalChoicePrompt:
      'OR (for part c, 2M): Name two useful substances selectively reabsorbed along a healthy nephron tubule and two factors regulating water reabsorption.',
    stepByStepSolution: [
      {
        stepLabel: '(a) Hormone & Gland',
        marksAwarded: '1 Mark',
        detail: 'Insulin secreted by the Pancreas.',
      },
      {
        stepLabel: '(b) Filtration Unit',
        marksAwarded: '1 Mark',
        detail: 'Nephron (comprising glomerulus inside Bowman’s capsule + renal tubule).',
      },
      {
        stepLabel: '(c) Dialysis vs Nephron',
        marksAwarded: '2 Marks',
        detail:
          'Both remove nitrogenous wastes like urea by diffusion, but unlike a healthy nephron, an artificial kidney has NO selective tubular reabsorption step.',
      },
    ],
    keyValuePoints: ['Insulin / Pancreas', 'Nephron', 'No reabsorption in dialysis'],
  },
  {
    id: 'sci-q16',
    questionNumber: 16,
    subject: 'Science',
    unit: 'Biology',
    sectionCode: 'A',
    section: 'Section A · Biology (30 Marks)',
    marks: 5,
    difficulty: 'Standard Board',
    questionType: 'Long Answer (5M)',
    chapterOrText: 'Ch. 5 & 7: Biology Long Answer (Circulation / Reproduction)',
    prompt:
      '(a) Trace the pathway of double circulation in the human heart, naming all four chambers and major blood vessels. (b) Why is separation of oxygenated and deoxygenated blood essential in mammals and birds?',
    internalChoicePrompt:
      'OR: (a) Describe the role of ovary, oviduct (fallopian tube), uterus, and placenta in human female reproduction. (b) State two contraceptive methods and identify which prevents STDs.',
    stepByStepSolution: [
      {
        stepLabel: 'Pulmonary Circuit',
        marksAwarded: '2 Marks',
        detail: 'Right Atrium → Right Ventricle → Pulmonary Artery → Lungs (oxygenation) → Pulmonary Vein → Left Atrium.',
      },
      {
        stepLabel: 'Systemic Circuit',
        marksAwarded: '2 Marks',
        detail: 'Left Atrium → Left Ventricle → Aorta → Body Organs → Vena Cava → Right Atrium.',
      },
      {
        stepLabel: 'Biological Necessity',
        marksAwarded: '1 Mark',
        detail:
          'Warm-blooded birds and mammals have high energy demands to maintain constant body temperature; separating blood ensures efficient O₂ supply.',
      },
    ],
    keyValuePoints: ['Pulmonary + Systemic routes', '4 chambers named', 'Thermoregulation energy demand'],
  },

  // ============================================================================
  // SECTION B — CHEMISTRY (Q17–Q29 · 25 Marks)
  // 8×1M (7 MCQs + 1 A-R) + 1×2M VSA + 2×3M SA + 1×4M Case-Based + 1×5M LA
  // ============================================================================
  {
    id: 'sci-q17',
    questionNumber: 17,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 1: Chemical Reactions and Equations',
    prompt:
      'When 2 g of lead nitrate powder is heated strongly in a dry boiling tube, brown fumes are observed along with a yellow residue. Identify the brown gas evolved:',
    options: ['O₂', 'NO₂', 'N₂O', 'PbO vapour'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Thermal Decomposition Equation',
        marksAwarded: '1 Mark',
        detail: '2Pb(NO₃)₂(s) —Δ→ 2PbO(s) (yellow) + 4NO₂(g) (brown fumes) + O₂(g).',
      },
    ],
    keyValuePoints: ['NO₂ brown fumes', 'Yellow PbO residue'],
  },
  {
    id: 'sci-q18',
    questionNumber: 18,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 1: Chemical Reactions and Equations',
    prompt:
      'In the reaction CuO(s) + H₂(g) —Δ→ Cu(s) + H₂O(l), which pair correctly identifies the oxidising agent and the substance oxidised?',
    options: ['H₂ and CuO', 'CuO and H₂', 'Cu and H₂O', 'CuO and Cu'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Redox Identification',
        marksAwarded: '1 Mark',
        detail: 'CuO loses oxygen (reduced) so CuO is the oxidising agent; H₂ gains oxygen to form H₂O so H₂ is oxidised.',
      },
    ],
    keyValuePoints: ['Oxidising agent = CuO', 'Oxidised = H₂'],
  },
  {
    id: 'sci-q19',
    questionNumber: 19,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 2: Acids, Bases and Salts',
    prompt:
      'A student adds 10 mL of dilute HCl to an unknown white powder and observes brisk effervescence of a colourless gas that turns lime water milky. The powder is:',
    options: ['NaCl', 'CaSO₄', 'Na₂CO₃', 'NaOH'],
    correctOptionIndex: 2,
    stepByStepSolution: [
      {
        stepLabel: 'Carbonate-Acid Test',
        marksAwarded: '1 Mark',
        detail: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑; CO₂ turns lime water milky via CaCO₃ precipitate.',
      },
    ],
    keyValuePoints: ['Metal carbonate + Acid → CO₂'],
  },
  {
    id: 'sci-q20',
    questionNumber: 20,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 3: Metals and Non-metals',
    prompt: 'Which metal reacts ONLY with steam (not cold or hot water) to liberate hydrogen gas?',
    options: ['Sodium', 'Calcium', 'Magnesium', 'Iron'],
    correctOptionIndex: 3,
    stepByStepSolution: [
      {
        stepLabel: 'Metal-Water Reactivity',
        marksAwarded: '1 Mark',
        detail: '3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g).',
      },
    ],
    keyValuePoints: ['Al, Fe, Zn react only with steam'],
  },
  {
    id: 'sci-q21',
    questionNumber: 21,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 4: Carbon and its Compounds',
    prompt:
      'Which of the following belongs to the homologous series of alkynes and contains 4 carbon atoms?',
    options: ['C₄H₁₀', 'C₄H₈', 'C₄H₆', 'C₃H₄'],
    correctOptionIndex: 2,
    stepByStepSolution: [
      {
        stepLabel: 'General Formula Check',
        marksAwarded: '1 Mark',
        detail: 'Alkynes follow CₙH₂ₙ₋₂; for n = 4, C₄H₆ (Butyne).',
      },
    ],
    keyValuePoints: ['CₙH₂ₙ₋₂', 'C₄H₆'],
  },
  {
    id: 'sci-q22',
    questionNumber: 22,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 2: Acids, Bases and Salts',
    prompt:
      'Tooth enamel made of calcium hydroxyapatite begins to corrode when the pH inside the mouth falls below:',
    options: ['7.0', '6.5', '5.5', '8.2'],
    correctOptionIndex: 2,
    stepByStepSolution: [
      {
        stepLabel: 'NCERT pH Threshold',
        marksAwarded: '1 Mark',
        detail: 'Tooth decay starts when mouth pH drops below 5.5 due to bacterial acid production.',
      },
    ],
    keyValuePoints: ['pH < 5.5'],
  },
  {
    id: 'sci-q23',
    questionNumber: 23,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 3: Metals and Non-metals',
    prompt:
      'In the Thermit reaction used to join cracked railway tracks, iron(III) oxide reacts with which metal powder?',
    options: ['Zinc', 'Aluminium', 'Magnesium', 'Copper'],
    correctOptionIndex: 1,
    stepByStepSolution: [
      {
        stepLabel: 'Thermit Equation',
        marksAwarded: '1 Mark',
        detail: 'Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat.',
      },
    ],
    keyValuePoints: ['Al reduces Fe₂O₃'],
  },
  {
    id: 'sci-q24',
    questionNumber: 24,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 1,
    difficulty: 'Competency / HOTS',
    questionType: 'Assertion-Reason',
    chapterOrText: 'Ch. 2: Acids, Bases and Salts',
    assertion: 'Assertion (A): Dry HCl gas does not change the colour of dry blue litmus paper.',
    reason: 'Reason (R): Acids ionise to produce H⁺(aq) / H₃O⁺ ions only in the presence of water.',
    prompt: 'Select the correct option for the Assertion and Reason:',
    options: AR_OPTIONS,
    correctOptionIndex: 0,
    stepByStepSolution: [
      {
        stepLabel: 'Assertion-Reason Logic',
        marksAwarded: '1 Mark',
        detail: 'Both A and R are true, and water-dependent ionisation correctly explains why dry HCl fails to turn dry litmus red.',
      },
    ],
    keyValuePoints: ['Option A'],
  },
  {
    id: 'sci-q25',
    questionNumber: 25,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 2,
    difficulty: 'Standard Board',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 1: Chemical Reactions and Equations',
    prompt:
      'A solution of potassium iodide is mixed with lead nitrate solution in a test tube. (a) State the colour and name of the precipitate formed. (b) Write the balanced equation and name the reaction type.',
    internalChoicePrompt:
      'OR: Why does shiny brown copper powder turn black when heated in an open china dish? Write the balanced chemical equation.',
    stepByStepSolution: [
      {
        stepLabel: 'Precipitate Observation',
        marksAwarded: '1 Mark',
        detail: 'Bright yellow precipitate of Lead(II) iodide (PbI₂) is formed.',
      },
      {
        stepLabel: 'Equation & Classification',
        marksAwarded: '1 Mark',
        detail: 'Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq); Double displacement (precipitation) reaction.',
      },
    ],
    keyValuePoints: ['Yellow precipitate', 'PbI₂', 'Double displacement'],
  },
  {
    id: 'sci-q26',
    questionNumber: 26,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 3,
    difficulty: 'Standard Board',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 2: Acids, Bases and Salts',
    prompt:
      'Explain the Chlor-Alkali process with a balanced chemical equation. Name the gases evolved at anode and cathode, and state one use of the alkaline solution formed.',
    stepByStepSolution: [
      {
        stepLabel: 'Balanced Equation',
        marksAwarded: '1 Mark',
        detail: '2NaCl(aq) + 2H₂O(l) —Electricity→ 2NaOH(aq) + Cl₂(g) + H₂(g).',
      },
      {
        stepLabel: 'Electrode Products',
        marksAwarded: '1 Mark',
        detail: 'Chlorine (Cl₂) at anode (+); Hydrogen (H₂) at cathode (−); NaOH near cathode.',
      },
      {
        stepLabel: 'Use of NaOH',
        marksAwarded: '1 Mark',
        detail: 'Used in manufacturing soaps, detergents, paper, and artificial fibres.',
      },
    ],
    keyValuePoints: ['Cl₂ at anode', 'H₂ at cathode', 'NaOH use'],
  },
  {
    id: 'sci-q27',
    questionNumber: 27,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 3,
    difficulty: 'Competency / HOTS',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 3: Metals and Non-metals',
    prompt:
      'Differentiate between roasting and calcination with one balanced equation each. Name the method used to extract metals at the top of the reactivity series.',
    internalChoicePrompt:
      'OR: What are amphoteric oxides? Give two examples and write balanced equations showing Al₂O₃ reacting with HCl and NaOH.',
    stepByStepSolution: [
      {
        stepLabel: 'Roasting',
        marksAwarded: '1 Mark',
        detail: 'Heating sulphide ores strongly in excess air: 2ZnS + 3O₂ —Δ→ 2ZnO + 2SO₂.',
      },
      {
        stepLabel: 'Calcination',
        marksAwarded: '1 Mark',
        detail: 'Heating carbonate ores in limited air: ZnCO₃ —Δ→ ZnO + CO₂.',
      },
      {
        stepLabel: 'Top Reactivity Extraction',
        marksAwarded: '1 Mark',
        detail: 'Electrolytic reduction of molten chlorides or oxides (e.g., NaCl, Al₂O₃).',
      },
    ],
    keyValuePoints: ['Roasting = sulphide + excess O₂', 'Calcination = carbonate + limited air', 'Electrolysis'],
  },
  {
    id: 'sci-q28',
    questionNumber: 28,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 4,
    difficulty: 'Competency / HOTS',
    questionType: 'Case-Based (4M)',
    chapterOrText: 'Ch. 2 & 3: Chemistry Case Study (Salts & Reactivity)',
    passageOrContext:
      'A chemistry teacher sets up three test tubes: Tube X contains blue CuSO₄ solution with an iron nail dipped in it; Tube Y contains dil. HCl with zinc granules; Tube Z contains gypsum heated carefully at 373 K to prepare a surgical plaster compound.',
    prompt:
      '(a) [1M] What colour change is observed in Tube X after 20 minutes? (b) [1M] How do you test the gas evolved in Tube Y? (c) [2M] Write the chemical equation for Tube Z and explain why the product must be stored in moisture-proof containers.',
    internalChoicePrompt:
      'OR (for part c, 2M): Why does iron displace copper from CuSO₄ in Tube X, whereas copper cannot displace iron from FeSO₄? Write the balanced reaction in Tube X.',
    stepByStepSolution: [
      {
        stepLabel: '(a) Tube X Colour Shift',
        marksAwarded: '1 Mark',
        detail: 'Blue CuSO₄ solution fades to pale green FeSO₄, and a reddish-brown copper deposit forms on the nail.',
      },
      {
        stepLabel: '(b) Tube Y Gas Test',
        marksAwarded: '1 Mark',
        detail: 'Hydrogen gas evolved burns with a characteristic "pop" sound when a burning matchstick is brought near the mouth.',
      },
      {
        stepLabel: '(c) Plaster of Paris Equation & Storage',
        marksAwarded: '2 Marks',
        detail:
          'CaSO₄·2H₂O —373K→ CaSO₄·½H₂O + 1½H₂O. It absorbs atmospheric moisture and sets into a hard solid gypsum mass if left open.',
      },
    ],
    keyValuePoints: ['Blue → pale green', 'H₂ pop test', '373 K Gypsum → PoP'],
  },
  {
    id: 'sci-q29',
    questionNumber: 29,
    subject: 'Science',
    unit: 'Chemistry',
    sectionCode: 'B',
    section: 'Section B · Chemistry (25 Marks)',
    marks: 5,
    difficulty: 'Topper Indirect',
    questionType: 'Long Answer (5M)',
    chapterOrText: 'Ch. 4: Carbon and its Compounds',
    prompt:
      '(a) Why does carbon form covalent compounds rather than C⁴⁺ or C⁴⁻ ions? (b) Organic compound A (C₂H₆O) dehydrates with excess conc. H₂SO₄ at 443 K to give gas B (C₂H₄), and oxidises with alkaline KMnO₄ to give acid C (C₂H₄O₂). Identify A, B, C and write balanced equations for both reactions.',
    internalChoicePrompt:
      'OR: (a) Explain the cleansing action of soap with micelle formation. (b) Why do soaps fail to form lather in hard water, whereas detergents succeed?',
    stepByStepSolution: [
      {
        stepLabel: 'Why Covalent',
        marksAwarded: '2 Marks',
        detail:
          'Gaining 4 e⁻ makes 6 protons hold 10 electrons unstably; losing 4 e⁻ demands enormous ionisation energy. Thus carbon shares 4 valence electrons.',
      },
      {
        stepLabel: 'Identification of A, B, C',
        marksAwarded: '1.5 Marks',
        detail: 'A = Ethanol (CH₃CH₂OH), B = Ethene (CH₂=CH₂), C = Ethanoic acid (CH₃COOH).',
      },
      {
        stepLabel: 'Balanced Equations',
        marksAwarded: '1.5 Marks',
        detail:
          'CH₃CH₂OH —conc. H₂SO₄, 443K→ CH₂=CH₂ + H₂O; CH₃CH₂OH + 2[O] —Alk. KMnO₄→ CH₃COOH + H₂O.',
      },
    ],
    keyValuePoints: ['4 valence e⁻ sharing', 'Ethanol / Ethene / Ethanoic acid', '443 K dehydration'],
  },

  // ============================================================================
  // SECTION C — PHYSICS (Q30–Q39 · 25 Marks)
  // 3×1M (2 MCQs + 1 A-R) + 2×2M VSA + 3×3M SA + 1×4M Case-Based + 1×5M LA
  // ============================================================================
  {
    id: 'sci-q30',
    questionNumber: 30,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 10: Light – Reflection and Refraction',
    prompt:
      'An object is placed at 20 cm in front of a convex mirror of focal length 15 cm. The image formed will always be:',
    options: [
      'Real, inverted, and magnified',
      'Virtual, erect, and magnified',
      'Virtual, erect, and diminished',
      'Real, inverted, and same size',
    ],
    correctOptionIndex: 2,
    stepByStepSolution: [
      {
        stepLabel: 'Convex Mirror Property',
        marksAwarded: '1 Mark',
        detail: 'A convex mirror always forms a virtual, erect, and diminished image between P and F.',
      },
    ],
    keyValuePoints: ['Virtual, erect, diminished'],
  },
  {
    id: 'sci-q31',
    questionNumber: 31,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'MCQ',
    chapterOrText: 'Ch. 11: The Human Eye and the Colourful World',
    prompt:
      'When white light passes through a triangular glass prism, the colour that suffers the minimum deviation is:',
    options: ['Violet', 'Blue', 'Green', 'Red'],
    correctOptionIndex: 3,
    stepByStepSolution: [
      {
        stepLabel: 'Dispersion Principle',
        marksAwarded: '1 Mark',
        detail: 'Red has the longest wavelength in the visible spectrum and deviates least.',
      },
    ],
    keyValuePoints: ['Red = minimum deviation'],
  },
  {
    id: 'sci-q32',
    questionNumber: 32,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 1,
    difficulty: 'Standard Board',
    questionType: 'Assertion-Reason',
    chapterOrText: 'Ch. 13: Magnetic Effects of Electric Current',
    assertion: 'Assertion (A): Two magnetic field lines never intersect each other.',
    reason:
      'Reason (R): At the point of intersection, a compass needle would point in two directions simultaneously, which is impossible.',
    prompt: 'Select the correct option for the Assertion and Reason:',
    options: AR_OPTIONS,
    correctOptionIndex: 0,
    stepByStepSolution: [
      {
        stepLabel: 'Assertion-Reason Logic',
        marksAwarded: '1 Mark',
        detail: 'Both A and R are true, and R correctly explains why magnetic field lines cannot cross.',
      },
    ],
    keyValuePoints: ['Option A'],
  },
  {
    id: 'sci-q33',
    questionNumber: 33,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 2,
    difficulty: 'Standard Board',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 10: Light – Reflection and Refraction',
    prompt:
      'Light enters from air into diamond having refractive index 2.42. Calculate the speed of light in diamond given speed of light in vacuum is 3 × 10⁸ m/s.',
    stepByStepSolution: [
      {
        stepLabel: 'Formula Statement',
        marksAwarded: '1 Mark',
        detail: 'n = c / v → v = c / n.',
      },
      {
        stepLabel: 'Substitution & Unit',
        marksAwarded: '1 Mark',
        detail: 'v = (3 × 10⁸) / 2.42 ≈ 1.24 × 10⁸ m/s.',
      },
    ],
    keyValuePoints: ['n = c/v', '1.24 × 10⁸ m/s'],
  },
  {
    id: 'sci-q34',
    questionNumber: 34,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 2,
    difficulty: 'Competency / HOTS',
    questionType: 'Very Short Answer (2M)',
    chapterOrText: 'Ch. 13: Magnetic Effects of Electric Current',
    prompt:
      'An electron enters a magnetic field directed vertically downward while moving horizontally toward East. Find the direction of force on the electron and state the rule used.',
    internalChoicePrompt:
      'OR: Why is an earth wire connected to the metallic body of heavy appliances like an electric iron?',
    stepByStepSolution: [
      {
        stepLabel: 'Conventional Current Flip',
        marksAwarded: '0.5 Mark',
        detail: 'Electron (−ve) moves East → conventional current I points WEST.',
      },
      {
        stepLabel: 'Fleming’s Left-Hand Rule',
        marksAwarded: '1.5 Marks',
        detail: 'Forefinger (B) Downward, Middle finger (I) West → Thumb (Force) points SOUTH.',
      },
    ],
    keyValuePoints: ['Current = West', 'Fleming’s Left-Hand Rule', 'Force = South'],
  },
  {
    id: 'sci-q35',
    questionNumber: 35,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 3,
    difficulty: 'Standard Board',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 11: The Human Eye and the Colourful World',
    prompt:
      'A student sitting on the last bench cannot read the blackboard clearly. Name the eye defect, state two possible causes, and explain how a corrective lens resolves it.',
    stepByStepSolution: [
      {
        stepLabel: 'Defect Name',
        marksAwarded: '1 Mark',
        detail: 'Myopia (Near-sightedness).',
      },
      {
        stepLabel: 'Two Causes',
        marksAwarded: '1 Mark',
        detail: '(1) Excessive curvature of the eye lens, (2) Elongation of the eyeball.',
      },
      {
        stepLabel: 'Correction',
        marksAwarded: '1 Mark',
        detail: 'Concave (diverging) lens of suitable negative power diverges incoming rays so the image forms sharply ON the retina.',
      },
    ],
    keyValuePoints: ['Myopia', 'Curvature / Elongated eyeball', 'Concave lens'],
  },
  {
    id: 'sci-q36',
    questionNumber: 36,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 3,
    difficulty: 'Topper Indirect',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 12: Electricity',
    prompt:
      'A wire of resistance 16 Ω is melted and recast into a wire of half its original length. Calculate the new resistance of the wire. Does its resistivity change?',
    internalChoicePrompt:
      'OR: Two lamps rated 100 W; 220 V and 60 W; 220 V are connected in parallel to a 220 V mains. Calculate the total current drawn from the line.',
    stepByStepSolution: [
      {
        stepLabel: 'Volume Conservation',
        marksAwarded: '1 Mark',
        detail: 'V = A·L constant; L′ = L/2 → A′ = 2A.',
      },
      {
        stepLabel: 'New Resistance',
        marksAwarded: '1.5 Marks',
        detail: 'R′ = ρL′/A′ = ρ(L/2)/(2A) = R/4 = 16/4 = 4 Ω.',
      },
      {
        stepLabel: 'Resistivity Rule',
        marksAwarded: '0.5 Mark',
        detail: 'Resistivity ρ remains unchanged since material and temperature are constant.',
      },
    ],
    keyValuePoints: ['A′ = 2A', 'R′ = 4 Ω', 'ρ unchanged'],
  },
  {
    id: 'sci-q37',
    questionNumber: 37,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 3,
    difficulty: 'Competency / HOTS',
    questionType: 'Short Answer (3M)',
    chapterOrText: 'Ch. 13: Magnetic Effects of Electric Current',
    prompt:
      'What is a solenoid? Describe the magnetic field inside a current-carrying solenoid and state two ways to increase the strength of an electromagnet made from it.',
    stepByStepSolution: [
      {
        stepLabel: 'Definition',
        marksAwarded: '1 Mark',
        detail: 'A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder.',
      },
      {
        stepLabel: 'Inside Field Pattern',
        marksAwarded: '1 Mark',
        detail: 'Parallel, straight, equidistant lines indicating a uniform magnetic field at all points inside.',
      },
      {
        stepLabel: 'Increasing Strength',
        marksAwarded: '1 Mark',
        detail: '(1) Increase current magnitude I, (2) Increase number of turns per unit length (or insert a soft iron core).',
      },
    ],
    keyValuePoints: ['Uniform parallel field inside', 'Increase I', 'Increase turns / soft iron core'],
  },
  {
    id: 'sci-q38',
    questionNumber: 38,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 4,
    difficulty: 'Topper Indirect',
    questionType: 'Case-Based (4M)',
    chapterOrText: 'Ch. 12: Physics Case Study (Combination Circuit)',
    passageOrContext:
      'In a domestic study lamp circuit, two resistors R₁ = 6 Ω and R₂ = 12 Ω are connected in parallel, and this parallel pair is connected in series with a third resistor R₃ = 4 Ω across a 12 V DC power supply.',
    prompt:
      '(a) [1M] Calculate the equivalent resistance of the parallel pair R₁ and R₂. (b) [1M] Find the total resistance and total current from the 12 V supply. (c) [2M] Calculate the potential difference across R₃ and the heat generated in R₃ in 10 seconds.',
    internalChoicePrompt:
      'OR (for part c, 2M): Calculate the individual currents flowing through R₁ (6 Ω) and R₂ (12 Ω).',
    stepByStepSolution: [
      {
        stepLabel: '(a) Parallel Resistance',
        marksAwarded: '1 Mark',
        detail: '1/R_p = 1/6 + 1/12 = 3/12 → R_p = 4 Ω.',
      },
      {
        stepLabel: '(b) Total R & Current',
        marksAwarded: '1 Mark',
        detail: 'R_total = 4 + 4 = 8 Ω; I = V/R_total = 12/8 = 1.5 A.',
      },
      {
        stepLabel: '(c) PD & Heat in R₃',
        marksAwarded: '2 Marks',
        detail: 'V₃ = I·R₃ = 1.5 × 4 = 6 V; H = I²R₃t = (1.5)² × 4 × 10 = 90 J.',
      },
    ],
    keyValuePoints: ['R_p = 4 Ω', 'I = 1.5 A', 'V₃ = 6 V', 'H = 90 J'],
  },
  {
    id: 'sci-q39',
    questionNumber: 39,
    subject: 'Science',
    unit: 'Physics',
    sectionCode: 'C',
    section: 'Section C · Physics (25 Marks)',
    marks: 5,
    difficulty: 'Standard Board',
    questionType: 'Long Answer (5M)',
    chapterOrText: 'Ch. 10: Light – Reflection and Refraction',
    prompt:
      '(a) State Snell’s law of refraction and define 1 Dioptre of lens power. (b) An object 5 cm tall is placed 20 cm in front of a concave mirror of focal length 15 cm. Calculate image position, magnification, height, and nature.',
    internalChoicePrompt:
      'OR: (a) State Ohm’s law and Joule’s law of heating. (b) A 4 Ω resistance wire draws current from a 12 V battery for 5 minutes. Calculate current, power, and total heat energy in Joules.',
    stepByStepSolution: [
      {
        stepLabel: 'Snell’s Law & 1 Dioptre',
        marksAwarded: '2 Marks',
        detail: 'sin i / sin r = constant (n₂₁). 1 Dioptre is the power of a lens whose focal length is 1 metre.',
      },
      {
        stepLabel: 'Cartesian Sign Setup',
        marksAwarded: '1 Mark',
        detail: 'h = +5 cm, u = −20 cm, f = −15 cm.',
      },
      {
        stepLabel: 'Mirror Formula',
        marksAwarded: '1 Mark',
        detail: '1/v = 1/f − 1/u = −1/15 + 1/20 = −1/60 → v = −60 cm (60 cm in front of mirror).',
      },
      {
        stepLabel: 'Magnification & Nature',
        marksAwarded: '1 Mark',
        detail: 'm = −v/u = −(−60)/(−20) = −3 → h′ = −15 cm; Real, Inverted, Enlarged.',
      },
    ],
    keyValuePoints: ['1 D = 1 m⁻¹', 'v = −60 cm', 'h′ = −15 cm', 'Real & inverted'],
  },
];
