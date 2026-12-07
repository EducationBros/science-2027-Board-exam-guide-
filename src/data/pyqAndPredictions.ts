import { PYQItem } from '../types/curriculum';

export const PYQ_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017] as const;

export const PYQ_AND_PREDICTED_BANK: PYQItem[] = [
  // 2026 CBSE Board Exam Questions
  {
    id: 'pyq-2026-1',
    year: 2026,
    chapterId: 1,
    unit: 'Chemistry',
    marks: 3,
    category: 'Past Paper',
    question:
      'A reddish-brown metal X on heating in air forms a black coating Y. When hydrogen gas is passed over heated Y, metal X is regenerated. Identify X and Y, write balanced equations for both steps, and identify the oxidising agent in the second step.',
    markingSchemeSteps: [
      'Identify X = Copper (Cu) and Y = Copper(II) oxide (CuO) [1 Mark]',
      'Step 1: 2Cu(s) + O₂(g) —Δ→ 2CuO(s); Step 2: CuO(s) + H₂(g) —Δ→ Cu(s) + H₂O(l) [1.5 Marks]',
      'Oxidising agent in step 2 = CuO (since it loses oxygen and oxidises H₂ to H₂O) [0.5 Mark]'
    ],
    finalAnswer: 'X = Cu, Y = CuO; Oxidising agent = CuO.',
    examinerTip: 'Always state physical state symbols (s), (g), (l) and arrow heating sign Δ for full credit.'
  },
  {
    id: 'pyq-2026-2',
    year: 2026,
    chapterId: 10,
    unit: 'Physics',
    marks: 5,
    category: 'Past Paper',
    question:
      'A 4 cm tall object is placed perpendicular to the principal axis of a convex lens of focal length 24 cm at a distance of 16 cm from the optical centre. Calculate the position, nature, and size of the image. Also draw a labelled ray diagram to verify.',
    markingSchemeSteps: [
      'Given: h = +4 cm, f = +24 cm (convex lens), u = −16 cm [1 Mark]',
      'Lens formula: 1/v − 1/u = 1/f → 1/v = 1/24 + 1/(−16) = (2 − 3)/48 = −1/48 → v = −48 cm [2 Marks]',
      'Magnification m = v/u = (−48)/(−16) = +3 → h′ = m × h = +12 cm [1 Mark]',
      'Nature: Virtual, erect, magnified (on same side as object); ray diagram with arrows [1 Mark]'
    ],
    finalAnswer: 'v = −48 cm, h′ = +12 cm, Virtual & Erect.',
    examinerTip: 'When |u| < f in a convex lens, v MUST come out negative—use that as an immediate self-check!'
  },
  {
    id: 'pyq-2026-3',
    year: 2026,
    chapterId: 5,
    unit: 'Biology',
    marks: 3,
    category: 'Past Paper',
    question:
      'Explain why desert plants take up carbon dioxide at night and still carry out photosynthesis during the daytime. How do guard cells regulate stomatal opening?',
    markingSchemeSteps: [
      'Desert plants close stomata during hot days to prevent excess transpiration water loss [1 Mark]',
      'They absorb CO₂ at night, convert it into an intermediate acid, and reduce it using solar energy stored during the day [1 Mark]',
      'Water enters guard cells → become turgid/swell → curved outer thin walls pull stomatal pore open; water loss makes them flaccid and closes pore [1 Mark]'
    ],
    finalAnswer: 'Night CO₂ uptake as intermediate prevents daytime water loss; turgor changes in guard cells open/close stomata.',
    examinerTip: 'Mention "turgidity of guard cells" explicitly—this exact phrase is on the CBSE marking key.'
  },
  {
    id: 'pyq-2026-4',
    year: 2026,
    chapterId: 12,
    unit: 'Physics',
    marks: 4,
    category: 'Past Paper',
    question:
      'Case Study: Three resistors R₁ = 6 Ω, R₂ = 12 Ω, and R₃ = 4 Ω are arranged such that R₁ and R₂ are in parallel and this combination is in series with R₃ across a 12 V battery. Find (a) equivalent resistance, (b) total current, (c) potential difference across R₃, and (d) heat generated in R₃ in 10 seconds.',
    markingSchemeSteps: [
      '(a) 1/R_p = 1/6 + 1/12 = 3/12 → R_p = 4 Ω; R_total = R_p + R₃ = 4 + 4 = 8 Ω [1 Mark]',
      '(b) I = V / R_total = 12 / 8 = 1.5 A [1 Mark]',
      '(c) V₃ = I × R₃ = 1.5 × 4 = 6 V [1 Mark]',
      '(d) H = I²R₃t = (1.5)² × 4 × 10 = 90 J [1 Mark]'
    ],
    finalAnswer: 'R_eq = 8 Ω, I = 1.5 A, V₃ = 6 V, H = 90 J.',
    examinerTip: 'Never forget SI units (Ω, A, V, J) at the end of every sub-part.'
  },
  // 2025 & 2024 & Earlier 10-Year Papers
  {
    id: 'pyq-2025-1',
    year: 2025,
    chapterId: 4,
    unit: 'Chemistry',
    marks: 5,
    category: 'Past Paper',
    question:
      'An organic compound A (C₂H₆O) is an active ingredient of cough syrups. On heating with excess conc. H₂SO₄ at 443 K it gives unsaturated gas B. On oxidation with alkaline KMnO₄, A gives carboxylic acid C. Identify A, B, C and write balanced equations for A → B and A + C → Ester.',
    markingSchemeSteps: [
      'A = Ethanol (CH₃CH₂OH), B = Ethene (CH₂=CH₂), C = Ethanoic acid (CH₃COOH) [1.5 Marks]',
      'Dehydration: CH₃CH₂OH —conc. H₂SO₄, 443K→ CH₂=CH₂ + H₂O [1.5 Marks]',
      'Esterification: CH₃COOH + CH₃CH₂OH —conc. H₂SO₄→ CH₃COOC₂H₅ + H₂O [2 Marks]'
    ],
    finalAnswer: 'A = Ethanol, B = Ethene, C = Ethanoic acid.',
    examinerTip: 'Write the IUPAC names alongside structural formulas to safeguard full marks.'
  },
  {
    id: 'pyq-2025-2',
    year: 2025,
    chapterId: 8,
    unit: 'Biology',
    marks: 3,
    category: 'Past Paper',
    question:
      'In a cross between violet-flowered pea plant (VV) and white-flowered pea plant (vv), explain F₁ and F₂ progenies with ratios. What would happen if F₁ is crossed with the white parent?',
    markingSchemeSteps: [
      'F₁ generation: All Vv (Violet, because V is dominant over v) [1 Mark]',
      'F₂ generation (Vv × Vv): 3 Violet : 1 White (Phenotypic); 1 VV : 2 Vv : 1 vv (Genotypic) [1 Mark]',
      'Test cross (Vv × vv): 50% Violet (Vv) : 50% White (vv) → 1:1 ratio [1 Mark]'
    ],
    finalAnswer: 'F₁ = 100% Violet; F₂ = 3:1 (1:2:1); F₁ × vv = 1:1.',
    examinerTip: 'Draw a neat 2×2 Punnett grid even when not explicitly asked—examiners reward visual clarity.'
  },
  {
    id: 'pyq-2024-1',
    year: 2024,
    chapterId: 2,
    unit: 'Chemistry',
    marks: 3,
    category: 'Past Paper',
    question:
      'A white powder used by doctors to support fractured bones is stored in moisture-proof containers. Name it, write its chemical formula, and show how it is prepared from gypsum.',
    markingSchemeSteps: [
      'Name: Plaster of Paris (Calcium sulphate hemihydrate), Formula: CaSO₄·½H₂O [1 Mark]',
      'Preparation: CaSO₄·2H₂O (Gypsum) —373 K→ CaSO₄·½H₂O + 1½H₂O [1 Mark]',
      'Moisture-proof storage: Reacts with moisture to set into hard solid gypsum mass, becoming useless [1 Mark]'
    ],
    finalAnswer: 'Plaster of Paris (CaSO₄·½H₂O); sets into gypsum upon absorbing moisture.',
    examinerTip: 'Always specify temperature "373 K" (100°C) above the reaction arrow.'
  },
  {
    id: 'pyq-2023-1',
    year: 2023,
    chapterId: 13,
    unit: 'Physics',
    marks: 3,
    category: 'Past Paper',
    question:
      'What is a solenoid? Draw the pattern of magnetic field lines around a current-carrying solenoid and explain how an electromagnet can be made using it.',
    markingSchemeSteps: [
      'Solenoid: A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder [1 Mark]',
      'Field pattern: Uniform parallel straight lines inside; bar-magnet-like closed loops outside (N → S) [1 Mark]',
      'Electromagnet: Inserting a soft iron core inside the solenoid strongly magnetises it while current flows [1 Mark]'
    ],
    finalAnswer: 'Parallel uniform inside field + soft iron core creates an electromagnet.',
    examinerTip: 'Label North and South poles using Clock-Face Rule and show arrows on field lines.'
  },
  {
    id: 'pyq-2022-1',
    year: 2022,
    chapterId: 7,
    unit: 'Biology',
    marks: 3,
    category: 'Past Paper',
    question:
      'How does the developing human embryo receive nourishment inside the mother’s body? Explain the structure and dual role of the placenta.',
    markingSchemeSteps: [
      'Placenta: Special disc-like tissue embedded in the uterine wall connecting mother and embryo [1 Mark]',
      'Structure: Contains villi on embryo’s side and blood spaces on mother’s side providing huge surface area [1 Mark]',
      'Dual Role: Transfers glucose & O₂ from mother to embryo; removes metabolic wastes from embryo to mother’s blood [1 Mark]'
    ],
    finalAnswer: 'Placental villi exchange glucose/O₂ inward and wastes outward.',
    examinerTip: 'Mention both "villi on embryo side" and "blood spaces on mother side".'
  },
  {
    id: 'pyq-2021-1',
    year: 2021,
    chapterId: 11,
    unit: 'Physics',
    marks: 2,
    category: 'Past Paper',
    question:
      'Why do stars appear to twinkle whereas planets do not twinkle, even though both shine in the night sky?',
    markingSchemeSteps: [
      'Stars are very distant point-sized sources; atmospheric refraction fluctuates continuously, varying apparent brightness (twinkling) [1 Mark]',
      'Planets are much closer and act as extended sources (collection of many point sources); total variation averages to zero [1 Mark]'
    ],
    finalAnswer: 'Point-source fluctuation vs extended-source averaging.',
    examinerTip: 'Keywords: "point-sized source", "continuously changing refractive index", "extended source averages out to zero".'
  },
  {
    id: 'pyq-2020-1',
    year: 2020,
    chapterId: 3,
    unit: 'Chemistry',
    marks: 3,
    category: 'Past Paper',
    question:
      'Differentiate between roasting and calcination with one balanced chemical equation for each.',
    markingSchemeSteps: [
      'Roasting: Heating sulphide ores strongly in excess air → 2ZnS + 3O₂ —Δ→ 2ZnO + 2SO₂ [1.5 Marks]',
      'Calcination: Heating carbonate ores strongly in limited air → ZnCO₃ —Δ→ ZnO + CO₂ [1.5 Marks]'
    ],
    finalAnswer: 'Roasting = Sulphides in excess air; Calcination = Carbonates in limited air.',
    examinerTip: 'Tabulate differences neatly for instant examiner readability.'
  },
  {
    id: 'pyq-2019-1',
    year: 2019,
    chapterId: 6,
    unit: 'Biology',
    marks: 3,
    category: 'Past Paper',
    question:
      'How does our body respond when adrenaline is secreted into the blood during an emergency situation?',
    markingSchemeSteps: [
      'Heartbeat increases supplying more oxygen to muscles [1 Mark]',
      'Blood supply to digestive system and skin reduces via arteriole contraction, diverting blood to skeletal muscles [1 Mark]',
      'Breathing rate rises due to diaphragm & rib muscle contractions (fight-or-flight readiness) [1 Mark]'
    ],
    finalAnswer: '↑ Heart rate, ↑ Breathing rate, blood diverted to skeletal muscles.',
    examinerTip: 'State all three physiological shifts clearly for 3/3 marks.'
  },
  {
    id: 'pyq-2018-1',
    year: 2018,
    chapterId: 9,
    unit: 'Biology',
    marks: 3,
    category: 'Past Paper',
    question:
      'What is biological magnification? Will the level of this magnification differ at various trophic levels of an ecosystem? Explain.',
    markingSchemeSteps: [
      'Definition: Progressive increase in concentration of non-biodegradable toxic chemicals (e.g., DDT) at successive trophic levels [1.5 Marks]',
      'Yes—levels increase sharply upward because chemicals are neither metabolised nor excreted, reaching maximum in top carnivores/humans [1.5 Marks]'
    ],
    finalAnswer: 'Yes, concentration rises at each step, peaking in top carnivores/humans.',
    examinerTip: 'Use the keyword "non-biodegradable" in your definition.'
  },
  {
    id: 'pyq-2017-1',
    year: 2017,
    chapterId: 12,
    unit: 'Physics',
    marks: 5,
    category: 'Past Paper',
    question:
      'State Ohm’s law. Draw a labelled circuit diagram to verify it experimentally. Why are coils of electric toasters made of an alloy rather than a pure metal?',
    markingSchemeSteps: [
      'Ohm’s Law: V ∝ I (V = IR) across a metallic conductor at constant temperature [1.5 Marks]',
      'Circuit diagram: Nichrome wire, series ammeter, parallel voltmeter, key, rheostat/cells [2 Marks]',
      'Alloys: Higher resistivity than pure metals and do not oxidise/burn easily at high temperatures [1.5 Marks]'
    ],
    finalAnswer: 'V = IR at constant T; alloys resist oxidation and have high ρ.',
    examinerTip: 'Never omit "at constant temperature" when stating Ohm’s Law—it costs 0.5 mark!'
  },

  // MOST REPEATED BOARD QUESTIONS (2017–2026 Frequency Analysis)
  {
    id: 'rep-1',
    year: 2026,
    chapterId: 5,
    unit: 'Biology',
    marks: 5,
    category: 'Most Repeated',
    frequencyCount: 8,
    yearsAppeared: [2017, 2018, 2019, 2020, 2022, 2024, 2025, 2026],
    question:
      'Describe double circulation in human beings. Why is it necessary in mammals and birds to keep oxygenated and deoxygenated blood separated?',
    markingSchemeSteps: [
      'Pulmonary circulation: Right ventricle → Pulmonary artery → Lungs (oxygenation) → Pulmonary vein → Left atrium [2 Marks]',
      'Systemic circulation: Left ventricle → Aorta → Body organs → Vena cava → Right atrium [2 Marks]',
      'Necessity: Warm-blooded birds & mammals need high continuous energy to maintain constant body temperature; separation ensures maximum O₂ delivery [1 Mark]'
    ],
    finalAnswer: 'Blood passes twice through heart per cycle; supports high energy demand for thermoregulation.',
    examinerTip: 'Most frequently asked 5-mark Biology question across 10 years—practise the schematic box diagram!'
  },
  {
    id: 'rep-2',
    year: 2026,
    chapterId: 2,
    unit: 'Chemistry',
    marks: 3,
    category: 'Most Repeated',
    frequencyCount: 7,
    yearsAppeared: [2017, 2019, 2020, 2022, 2023, 2025, 2026],
    question:
      'Explain the Chlor-Alkali process with a balanced chemical equation. Name the three products formed and state one industrial use of each.',
    markingSchemeSteps: [
      'Equation: 2NaCl(aq) + 2H₂O(l) —Electricity→ 2NaOH(aq) + Cl₂(g) + H₂(g) [1 Mark]',
      'Products & electrodes: Cl₂ at anode, H₂ at cathode, NaOH near cathode [1 Mark]',
      'Uses: NaOH (soaps/paper), Cl₂ (water treatment/PVC/bleaching powder), H₂ (fuels/ammonia for fertilisers) [1 Mark]'
    ],
    finalAnswer: 'Electrolysis of brine yields NaOH, Cl₂ (anode), H₂ (cathode).',
    examinerTip: 'Questions frequently swap the electrode names—memorise "Anode = Cl₂, Cathode = H₂".'
  },
  {
    id: 'rep-3',
    year: 2025,
    chapterId: 11,
    unit: 'Physics',
    marks: 5,
    category: 'Most Repeated',
    frequencyCount: 7,
    yearsAppeared: [2017, 2018, 2020, 2022, 2023, 2024, 2025],
    question:
      'A student sitting at the back bench cannot read the blackboard clearly. Name the defect of vision, list two causes, and draw ray diagrams showing the defect and its correction.',
    markingSchemeSteps: [
      'Defect: Myopia (Near-sightedness) [1 Mark]',
      'Causes: (1) Excessive curvature of eye lens, (2) Elongation of the eyeball [1.5 Marks]',
      'Correction: Concave (diverging) lens of suitable negative power forms virtual image at far point [2.5 Marks]'
    ],
    finalAnswer: 'Myopia; corrected by concave lens.',
    examinerTip: 'Draw THREE rays neatly: before lens, diverging after concave lens, focusing sharply ON the retina.'
  },
  {
    id: 'rep-4',
    year: 2026,
    chapterId: 4,
    unit: 'Chemistry',
    marks: 3,
    category: 'Most Repeated',
    frequencyCount: 6,
    yearsAppeared: [2018, 2019, 2021, 2023, 2024, 2026],
    question:
      'Explain the cleansing action of soap with the help of a micelle diagram. Why are soaps ineffective in hard water?',
    markingSchemeSteps: [
      'Soap molecules have hydrophilic ionic end (–COO⁻Na⁺) and hydrophobic hydrocarbon tail [1 Mark]',
      'In water, tails point inward trapping oily dirt while ionic heads face outward forming spherical micelles that rinse away [1 Mark]',
      'Hard water contains Ca²⁺ / Mg²⁺ ions which react with soap to form insoluble curdy precipitate (scum) [1 Mark]'
    ],
    finalAnswer: 'Micelle emulsifies grease; Ca²⁺/Mg²⁺ form insoluble scum with soap.',
    examinerTip: 'Clearly label "Hydrophilic head", "Hydrophobic tail", and "Oil droplet" in the micelle sketch.'
  },

  // 2027 PREDICTED QUESTION BANK & INDIRECT COMPETITIVE QUESTIONS
  {
    id: 'pred-2027-1',
    year: 2027,
    chapterId: 1,
    unit: 'Chemistry',
    marks: 3,
    category: '2027 Predicted',
    question:
      'Predicted 2027 Competency: A student heats 2 g of ferrous sulphate crystals in a dry boiling tube and notices water droplets near the mouth of the tube before the crystals turn white and then reddish-brown. Explain the sequence of chemical and physical changes with balanced equations.',
    markingSchemeSteps: [
      'Step 1 (Loss of 7H₂O): Green FeSO₄·7H₂O loses water of crystallisation → dirty white anhydrous FeSO₄ + 7H₂O (droplets on cool tube neck) [1 Mark]',
      'Step 2 (Thermal Decomposition): 2FeSO₄(s) —Δ→ Fe₂O₃(s) (reddish-brown) + SO₂(g) + SO₃(g) [1.5 Marks]',
      'Smell & test: Pungent burning sulphur odour; gases turn acidified K₂Cr₂O₇ paper green [0.5 Mark]'
    ],
    finalAnswer: 'Dehydration (green → white) followed by thermal decomposition to Fe₂O₃ + SO₂ + SO₃.',
    examinerTip: '2027 Board trend targets multi-step observation from Activity 1.5—don’t skip the intermediate white anhydrous stage!'
  },
  {
    id: 'pred-2027-2',
    year: 2027,
    chapterId: 12,
    unit: 'Physics',
    marks: 5,
    category: 'Indirect Competitive',
    question:
      'Competitive Indirect HOTS: Two identical resistors each of resistance R are first connected in series and then in parallel across the same battery of voltage V. Calculate the ratio of (i) total power consumed, and (ii) heat produced in 10 seconds in series vs parallel.',
    markingSchemeSteps: [
      'Series: R_s = R + R = 2R → Power P_s = V² / R_s = V² / (2R) [1.5 Marks]',
      'Parallel: 1/R_p = 1/R + 1/R = 2/R → R_p = R/2 → Power P_p = V² / R_p = 2V² / R [1.5 Marks]',
      '(i) Ratio P_s : P_p = (V²/2R) : (2V²/R) = 1 : 4 [1 Mark]',
      '(ii) Since H = P × t and time t = 10 s is identical, H_s : H_p = 1 : 4 [1 Mark]'
    ],
    finalAnswer: 'Power ratio = 1 : 4; Heat ratio = 1 : 4.',
    examinerTip: 'Trap alert: Students blindly use I²R without noticing I changes between series and parallel! Keep V constant via V²/R.'
  },
  {
    id: 'pred-2027-3',
    year: 2027,
    chapterId: 3,
    unit: 'Chemistry',
    marks: 3,
    category: 'Indirect Competitive',
    question:
      'Competitive Indirect HOTS: Four metals P, Q, R, S react as follows: P displaces Q from QSO₄; R reacts vigorously with cold water; S does not react even with steam; Q displaces S from its nitrate. Arrange P, Q, R, S in decreasing reactivity and predict which can be extracted by heating its oxide alone.',
    markingSchemeSteps: [
      'From clues: R reacts with cold water (highest, like Na/K); P > Q (P displaces Q); Q > S; S unreactive even with steam (lowest, like Cu/Ag) [1.5 Marks]',
      'Decreasing order: R > P > Q > S [0.5 Mark]',
      'Metal S lies at the bottom of the reactivity series and can be obtained by heating its oxide/sulphide alone [1 Mark]'
    ],
    finalAnswer: 'Order: R > P > Q > S; Metal S is extracted by simple heating.',
    examinerTip: 'Write each comparative inequality separately before merging into the final chain.'
  },
  {
    id: 'pred-2027-4',
    year: 2027,
    chapterId: 10,
    unit: 'Physics',
    marks: 3,
    category: '2027 Predicted',
    question:
      'Predicted 2027 Numerical: Refractive index of glass with respect to air is 3/2 and of water with respect to air is 4/3. If speed of light in glass is 2 × 10⁸ m/s, find speed of light in (a) vacuum/air, and (b) water.',
    markingSchemeSteps: [
      'n_g = c / v_g → 3/2 = c / (2 × 10⁸) → c = 3 × 10⁸ m/s [1.5 Marks]',
      'n_w = c / v_w → 4/3 = (3 × 10⁸) / v_w → v_w = (9/4) × 10⁸ = 2.25 × 10⁸ m/s [1.5 Marks]'
    ],
    finalAnswer: 'c = 3 × 10⁸ m/s; v_water = 2.25 × 10⁸ m/s.',
    examinerTip: 'Sanity check: Light travels fastest in air (3×10⁸), slower in water (2.25×10⁸), slowest in glass (2×10⁸).'
  },
  {
    id: 'pred-2027-5',
    year: 2027,
    chapterId: 6,
    unit: 'Biology',
    marks: 3,
    category: 'Indirect Competitive',
    question:
      'Competitive Indirect HOTS: A patient shows high blood glucose in urine tests, slow wound healing, and frequent urination, while another patient in the same clinic has an abnormally enlarged thyroid neck swelling. Identify both hormonal disorders, the deficient hormones, and feedback triggers.',
    markingSchemeSteps: [
      'Patient 1: Diabetes mellitus due to insufficient Insulin secreted by Pancreas; feedback normally releases insulin when blood glucose rises [1.5 Marks]',
      'Patient 2: Goitre due to low Thyroxine caused by dietary Iodine deficiency; thyroid swells trying to capture scarce iodine [1.5 Marks]'
    ],
    finalAnswer: 'Patient 1: Diabetes (Insulin); Patient 2: Goitre (Thyroxine / Iodine).',
    examinerTip: 'Map every symptom explicitly to the gland and hormone name.'
  },
  {
    id: 'pred-2027-6',
    year: 2027,
    chapterId: 13,
    unit: 'Physics',
    marks: 3,
    category: '2027 Predicted',
    question:
      'Predicted 2027 Competency: A proton enters a horizontal magnetic field directed toward North while moving vertically downward. Predict the direction of force on the proton. How would the answer change if an electron entered along the exact same path?',
    markingSchemeSteps: [
      'Proton (+ve charge) moves downward → Conventional current I = Downward (Middle finger down) [1 Mark]',
      'Magnetic field B = North (Forefinger North) → Thumb (Force) points toward EAST [1 Mark]',
      'For an Electron (−ve charge) moving downward, conventional current reverses (Upward) → Force reverses to WEST [1 Mark]'
    ],
    finalAnswer: 'Proton deflected East; Electron deflected West.',
    examinerTip: 'Always clearly state: "Direction of conventional current is opposite to electron motion."'
  }
];
