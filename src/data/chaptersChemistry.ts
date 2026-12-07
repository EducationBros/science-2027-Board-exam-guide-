import { ChapterData } from '../types/curriculum';

export const CHEMISTRY_CHAPTERS: ChapterData[] = [
  {
    id: 1,
    title: 'Chemical Reactions and Equations',
    unit: 'Chemistry',
    unitCode: 'Unit I: Chemical Substances — Nature and Behaviour',
    ncertRef: 'NCERT Class 10 Science · Chapter 1',
    weightage: '6–7 Marks',
    bigPicture: [
      'Chemical changes rearrange atoms by breaking old bonds and forming new substances with distinct properties.',
      'Every equation must obey the Law of Conservation of Mass: total atoms of each element on LHS equal RHS.',
      'Five core reaction classes: Combination, Decomposition (thermal, electrolytic, photolytic), Displacement, Double Displacement (precipitation), and Redox.',
      'CBSE Boards test colour changes, precipitate formulas, gas tests, and identifying oxidising/reducing agents directly from NCERT Activities.'
    ],
    keySections: [
      {
        heading: 'Core Reaction Types & NCERT Signatures',
        bullets: [
          'Combination (A + B → AB): Quick lime (CaO) + H₂O → Slaked lime Ca(OH)₂ + Heat (exothermic). Used in whitewashing; reacts slowly with atmospheric CO₂ to form shiny CaCO₃ layer in 2–3 days.',
          'Decomposition (AB → A + B, endothermic): Thermal (FeSO₄·7H₂O green → white → reddish-brown Fe₂O₃ + SO₂ + SO₃; Pb(NO₃)₂ → yellow PbO + brown NO₂ fumes + O₂), Electrolytic (2H₂O → 2H₂ at cathode + O₂ at anode in 2:1 volume ratio), Photolytic (2AgCl → 2Ag + Cl₂ in sunlight, white → grey; AgBr used in black-and-white photography).',
          'Displacement (A + BC → AC + B): More reactive metal displaces less reactive metal; Fe + CuSO₄ (blue) → FeSO₄ (pale green) + Cu (reddish-brown coating).',
          'Double Displacement: Ion exchange forming an insoluble precipitate; Na₂SO₄ + BaCl₂ → BaSO₄↓ (white ppt) + 2NaCl; Pb(NO₃)₂ + 2KI → PbI₂↓ (yellow ppt) + 2KNO₃.',
          'Redox: Oxidation = gain of O or loss of H; Reduction = loss of O or gain of H. Substance oxidised acts as Reducing Agent; substance reduced acts as Oxidising Agent.'
        ]
      },
      {
        heading: 'Oxidation in Everyday Life',
        bullets: [
          'Corrosion: Slow eating away of metals by moisture, air, or acids. Fe forms hydrated ferric oxide (rust, reddish-brown); Cu forms basic copper carbonate CuCO₃·Cu(OH)₂ (green); Ag forms Ag₂S (black).',
          'Rancidity: Aerial oxidation of fats/oils causing bad smell & taste. Prevented by antioxidants (BHA/BHT), airtight containers, refrigeration, and flushing chips bags with unreactive Nitrogen (N₂) gas.'
        ]
      }
    ],
    tables: [
      {
        title: 'High-Yield NCERT Colour Changes & Precipitates',
        headers: ['Reactants / Process', 'Initial Colour', 'Final Observation', 'Gas / Precipitate'],
        rows: [
          ['Heating FeSO₄·7H₂O', 'Pale green crystals', 'Reddish-brown solid', 'SO₂ & SO₃ (burning sulphur smell)'],
          ['Heating Pb(NO₃)₂', 'White powder', 'Yellow residue (PbO)', 'Brown NO₂ fumes + O₂'],
          ['AgCl in sunlight', 'White solid', 'Grey silver metal', 'Cl₂ gas evolved'],
          ['Fe nail in CuSO₄', 'Blue solution', 'Pale green FeSO₄ soln', 'Brown Cu deposit on iron'],
          ['Heating Cu powder in air', 'Reddish-brown Cu', 'Black CuO coating', 'Reverses to Cu on passing H₂'],
          ['Pb(NO₃)₂ + KI', 'Colourless solutions', 'Bright yellow ppt', 'PbI₂ (Lead iodide)']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 1.1',
        title: 'Burning Magnesium Ribbon',
        observation: 'Ribbon is rubbed with sandpaper to remove basic magnesium carbonate/oxide layer; burns with dazzling white flame leaving white MgO powder.',
        boardTakeaway: 'Combination + exothermic reaction; MgO dissolves partially in water to form alkaline Mg(OH)₂ (turns red litmus blue).'
      },
      {
        activityId: 'Activity 1.7',
        title: 'Electrolysis of Water',
        observation: 'Acidified water (few drops of dil. H₂SO₄) splits into gas bubbles: cathode collects twice the gas volume of anode.',
        boardTakeaway: 'Cathode = H₂ (burns with pop sound); Anode = O₂ (rekindles glowing splinter). Volume ratio H₂:O₂ = 2:1.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Oxidising vs Reducing Agent',
        content: 'In CuO + H₂ → Cu + H₂O: H₂ is oxidised to H₂O, so H₂ is the REDUCING agent. CuO is reduced to Cu, so CuO is the OXIDISING agent. Always pick agents from the REACTANT side only!'
      },
      {
        title: 'Board Trap: Respiration & Decomposition',
        content: 'Respiration (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy) is exothermic. Vegetable matter turning into compost is also exothermic, whereas thermal/photolytic decompositions are endothermic.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Thermal Decomposition of Ferrous Sulphate', expression: '2FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂(g) + SO₃(g)', unitOrNote: 'Green → Reddish-brown' },
      { label: 'Thermal Decomposition of Lead Nitrate', expression: '2Pb(NO₃)₂(s) —Δ→ 2PbO(s) + 4NO₂(g) + O₂(g)', unitOrNote: 'Brown NO₂ fumes' },
      { label: 'Whitewashing Carbonation', expression: 'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l)', unitOrNote: 'Shiny white finish' },
      { label: 'Double Displacement (Barium Sulphate)', expression: 'Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)', unitOrNote: 'White insoluble ppt' },
      { label: 'Copper Oxide Reduction', expression: 'CuO(s) + H₂(g) —Δ→ Cu(s) + H₂O(l)', unitOrNote: 'Black → Reddish-brown' }
    ],
    diagramCues: [
      {
        title: 'Electrolysis of Acidified Water Apparatus',
        labelsToMark: ['Carbon electrodes', 'Cathode (H₂, 2 vol)', 'Anode (O₂, 1 vol)', '6V Battery', 'Acidified water'],
        diagramType: 'electrolysis'
      }
    ],
    recap30Sec: [
      'Balance atoms by changing coefficients only, never subscripts.',
      'Thermal/Electrolytic/Photolytic decomposition = Endothermic; Combination & Respiration = Exothermic.',
      'Electrolysis of water gives 2:1 H₂ (cathode) : O₂ (anode).',
      'White AgCl turns grey in sunlight; BaSO₄ is white ppt; PbI₂ is yellow ppt.',
      'Oxidised reactant = Reducing agent; Reduced reactant = Oxidising agent.'
    ],
    audioTranscript:
      'Welcome to Chapter 1: Chemical Reactions and Equations, tailored for the 2027 CBSE Board Examination. Every chemical equation must obey the Law of Conservation of Mass, meaning you balance atoms using coefficients in front of formulas, never by altering subscripts. Let us review the five core reaction types and their NCERT activity colour signatures. First, combination reactions such as quick lime, calcium oxide, reacting vigorously with water to form slaked lime, releasing heat. Second, decomposition reactions, which absorb energy. Heating pale green ferrous sulphate crystals produces reddish-brown ferric oxide along with pungent sulphur dioxide and sulphur trioxide gases. Heating white lead nitrate releases brown nitrogen dioxide fumes and leaves yellow lead monoxide. Electrolysis of acidified water produces hydrogen at the cathode and oxygen at the anode in an exact two-to-one volume ratio. Photolytic decomposition turns white silver chloride grey in sunlight. Third, displacement reactions: an iron nail dipped in blue copper sulphate turns the solution pale green with a brown copper deposit. Fourth, double displacement reactions form precipitates like white barium sulphate or bright yellow lead iodide. Finally, remember the golden redox rule: the reactant that gets oxidised is the reducing agent, and the reactant that gets reduced is the oxidising agent.',
    mcqs: [
      {
        id: 'c1-q1',
        type: 'Activity / Concept',
        question: 'Before burning in air, a magnesium ribbon is cleaned by rubbing with sandpaper to remove a surface layer of:',
        options: ['Magnesium sulphide', 'Magnesium chloride', 'Basic magnesium carbonate / oxide', 'Magnesium nitrate'],
        correctIndex: 2,
        explanation: 'Moist air forms a protective layer of basic magnesium carbonate / MgO that hinders burning.'
      },
      {
        id: 'c1-q2',
        type: 'Reaction / Law',
        question: 'On heating solid lead(II) nitrate in a dry boiling tube, brown fumes are observed. These fumes consist of:',
        options: ['O₂ gas', 'NO₂ gas', 'N₂O gas', 'PbO vapour'],
        correctIndex: 1,
        explanation: '2Pb(NO₃)₂ → 2PbO + 4NO₂ (brown fumes) + O₂.'
      },
      {
        id: 'c1-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason below:',
        assertion: 'Assertion (A): Silver chloride turns grey when exposed to sunlight.',
        reason: 'Reason (R): Sunlight decomposes silver chloride into metallic silver and chlorine gas.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Photolytic decomposition 2AgCl(s) → 2Ag(s) (grey) + Cl₂(g) explains the colour change.'
      },
      {
        id: 'c1-q4',
        type: 'Numerical / Visual',
        question: 'In the reaction MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, identify the oxidising agent and the substance oxidised respectively:',
        options: ['HCl and MnO₂', 'MnO₂ and HCl', 'MnCl₂ and Cl₂', 'HCl and Cl₂'],
        correctIndex: 1,
        explanation: 'MnO₂ loses oxygen (reduced) so it is the oxidising agent; HCl loses hydrogen to form Cl₂ so HCl is oxidised.'
      },
      {
        id: 'c1-q5',
        type: 'Competency / Case',
        question: 'A student mixes aqueous solutions of Na₂SO₄ and BaCl₂ in a test tube. Which observation and reaction type accurately match?',
        options: [
          'Yellow precipitate of BaSO₄; Combination reaction',
          'White precipitate of BaSO₄; Double displacement reaction',
          'Blue precipitate of NaCl; Displacement reaction',
          'Effervescence of SO₂ gas; Thermal decomposition'
        ],
        correctIndex: 1,
        explanation: 'Ion exchange forms insoluble white BaSO₄ precipitate (double displacement / precipitation).'
      }
    ]
  },
  {
    id: 2,
    title: 'Acids, Bases and Salts',
    unit: 'Chemistry',
    unitCode: 'Unit I: Chemical Substances — Nature and Behaviour',
    ncertRef: 'NCERT Class 10 Science · Chapter 2',
    weightage: '6–7 Marks',
    bigPicture: [
      'Acids produce H⁺(aq) / H₃O⁺ ions only in aqueous medium; bases soluble in water are alkalis producing OH⁻(aq) ions.',
      'The pH scale (0–14) measures hydronium ion concentration: pH < 7 acidic, pH = 7 neutral, pH > 7 basic.',
      'Always add acid slowly to water with constant stirring—never water to acid—because dilution is highly exothermic.',
      'Chlor-alkali process (brine electrolysis) produces NaOH, Cl₂ (anode), and H₂ (cathode), feeding bleaching powder and baking/washing soda chemistry.'
    ],
    keySections: [
      {
        heading: 'Indicators, Reactions & Neutralisation',
        bullets: [
          'Olfactory indicators (onion, vanilla, clove oil) lose smell in bases but retain smell in acids.',
          'Acid + Metal → Salt + H₂(g) (pop sound test). Exception: Zn + 2NaOH —Δ→ Na₂ZnO₂ (Sodium zincate) + H₂.',
          'Acid + Metal Carbonate / Hydrogencarbonate → Salt + H₂O + CO₂(g). CO₂ turns lime water Ca(OH)₂ milky due to CaCO₃↓; excess CO₂ clears milkiness via soluble Ca(HCO₃)₂.',
          'Metallic oxides are basic (CuO + 2HCl → CuCl₂ blue-green + H₂O); Non-metallic oxides are acidic (CO₂ + Ca(OH)₂ → CaCO₃ + H₂O).'
        ]
      },
      {
        heading: 'pH in Everyday Life & Family of Salts',
        bullets: [
          'Human blood/body works best at pH 7.0–7.8; acid rain occurs when rainwater pH < 5.6; tooth decay starts when mouth pH < 5.5 (enamel = Ca₃(PO₄)₂).',
          'Antacids: Mild bases like Milk of Magnesia Mg(OH)₂ neutralise excess gastric HCl. Bee/nettle sting injects methanoic acid (HCOOH) — relieved by baking soda.',
          'Five Core Salts: NaOH (Chlor-alkali), Bleaching Powder CaOCl₂ (Cl₂ + dry slaked lime), Baking Soda NaHCO₃, Washing Soda Na₂CO₃·10H₂O, Plaster of Paris CaSO₄·½H₂O (from gypsum CaSO₄·2H₂O heated at 373 K).'
        ]
      }
    ],
    tables: [
      {
        title: 'Indicators & Five Board-Important Salts',
        headers: ['Substance / Indicator', 'Acid / Formula', 'Base / Preparation', 'Key Board Use / Observation'],
        rows: [
          ['Litmus / Methyl Orange', 'Red / Red', 'Blue / Yellow', 'Neutral litmus is purple; Methyl orange is orange'],
          ['Phenolphthalein', 'Colourless', 'Pink', 'Turns colourless again on neutralising base'],
          ['Bleaching Powder', 'CaOCl₂', 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O', 'Disinfecting water, oxidising agent, bleaching cotton'],
          ['Baking Soda / Powder', 'NaHCO₃', 'NaCl + H₂O + CO₂ + NH₃', 'Baking powder = NaHCO₃ + tartaric acid (neutralises bitter Na₂CO₃)'],
          ['Washing Soda', 'Na₂CO₃·10H₂O', 'Recrystallisation of Na₂CO₃', 'Removes permanent hardness of water; glass/soap industry'],
          ['Plaster of Paris', 'CaSO₄·½H₂O', 'Gypsum —373K→ PoP + 1½H₂O', 'Sets into hard gypsum mass with water; stored moisture-proof']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 2.9',
        title: 'Dry HCl Gas vs Moist Litmus',
        observation: 'Dry HCl gas does NOT change dry blue litmus paper, but turns wet blue litmus paper red.',
        boardTakeaway: 'H⁺ ions dissociate only in the presence of water (H₂O + HCl → H₃O⁺ + Cl⁻).'
      },
      {
        activityId: 'Activity 2.15',
        title: 'Water of Crystallisation in CuSO₄·5H₂O',
        observation: 'Blue copper sulphate crystals turn white on heating with water droplets on tube walls; adding water restores blue colour.',
        boardTakeaway: '5 molecules of water of crystallisation give CuSO₄·5H₂O its blue crystal structure.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Glucose & Alcohol Do Not Conduct',
        content: 'C₆H₁₂O₆ and C₂H₅OH contain hydrogen, yet their solutions do NOT glow the bulb because they do not ionise to release H⁺(aq) ions.'
      },
      {
        title: 'Board Trap: Gypsum Heating Temperature',
        content: 'Heating gypsum above 373 K drives off ALL water forming anhydrous CaSO₄ ("dead burnt plaster"), which fails to set with water.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Chlor-Alkali Process', expression: '2NaCl(aq) + 2H₂O(l) —elec→ 2NaOH(aq) + Cl₂(g) + H₂(g)', unitOrNote: 'Cl₂ at anode; H₂ & NaOH near cathode' },
      { label: 'Excess CO₂ in Lime Water', expression: 'CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq)', unitOrNote: 'Milkiness disappears' },
      { label: 'Baking Soda Heating', expression: '2NaHCO₃(s) —Δ→ Na₂CO₃(s) + H₂O(l) + CO₂(g)', unitOrNote: 'CO₂ makes cake spongy' },
      { label: 'Setting of Plaster of Paris', expression: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O', unitOrNote: 'Forms hard gypsum' }
    ],
    diagramCues: [
      {
        title: 'Chlor-Alkali Membrane Cell',
        labelsToMark: ['Brine (NaCl) inlet', 'Anode (+): Cl₂ gas', 'Cathode (−): H₂ gas', 'NaOH outlet', 'Ion-exchange membrane'],
        diagramType: 'chlor-alkali'
      }
    ],
    recap30Sec: [
      'Dry acids/bases do not show acidic/basic behaviour without water.',
      'Dilution = Add acid slowly to water, never water to acid.',
      'Tooth decay begins below pH 5.5; acid rain is below pH 5.6.',
      'Chlor-alkali: Brine → NaOH + Cl₂ (anode) + H₂ (cathode).',
      'Gypsum at 373 K → Plaster of Paris (CaSO₄·½H₂O).'
    ],
    audioTranscript:
      'Chapter 2: Acids, Bases and Salts. Remember the foundational NCERT rule: acids release hydronium ions only in aqueous solution, which is why dry HCl gas fails to turn dry blue litmus red. Always dilute concentrated acids by adding acid drop by drop into water while stirring, never water into acid, to avoid violent exothermic splashing. On the pH scale from zero to fourteen, human blood stays between 7.0 and 7.8, acid rain falls below pH 5.6, and tooth enamel starts corroding below pH 5.5. For salts, focus on the Chlor-Alkali process: electrolysing aqueous brine yields chlorine gas at the anode, hydrogen gas at the cathode, and sodium hydroxide near the cathode. Chlorine reacts with dry slaked lime to produce bleaching powder, CaOCl₂. Baking soda is sodium hydrogencarbonate; mixed with mild tartaric acid, it forms baking powder so sodium carbonate bitterness is neutralised. Washing soda carries ten molecules of water of crystallisation and removes permanent water hardness. Finally, heating gypsum carefully at 373 Kelvin produces Plaster of Paris, which sets back into hard gypsum when mixed with water.',
    mcqs: [
      {
        id: 'c2-q1',
        type: 'Activity / Concept',
        question: 'When dry HCl gas is passed over dry blue litmus paper, no colour change occurs because:',
        options: [
          'HCl gas is basic in dry state',
          'H⁺ ions are not produced in the absence of water',
          'Litmus paper reacts only with CO₂',
          'HCl gas evaporates before touching litmus'
        ],
        correctIndex: 1,
        explanation: 'Water is essential for HCl to ionise into H₃O⁺ and Cl⁻ ions.'
      },
      {
        id: 'c2-q2',
        type: 'Reaction / Law',
        question: 'During the Chlor-Alkali process, the products obtained at the anode and cathode respectively are:',
        options: ['H₂ and Cl₂', 'Cl₂ and H₂', 'NaOH and Cl₂', 'O₂ and H₂'],
        correctIndex: 1,
        explanation: 'Cl⁻ is oxidised to Cl₂ at the anode (+), while H₂ gas evolves at the cathode (−).'
      },
      {
        id: 'c2-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Tartaric acid is added to baking soda to prepare baking powder.',
        reason: 'Reason (R): Tartaric acid neutralises the bitter sodium carbonate formed when baking soda is heated.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Baking soda decomposes on heating to bitter Na₂CO₃; tartaric acid neutralises it into a pleasant-tasting tartrate salt.'
      },
      {
        id: 'c2-q4',
        type: 'Numerical / Visual',
        question: 'Equal volumes of solutions with pH = 2, pH = 5, pH = 8, and pH = 12 are tested with universal indicator. Which solution has the highest H⁺ ion concentration?',
        options: ['pH = 12', 'pH = 8', 'pH = 5', 'pH = 2'],
        correctIndex: 3,
        explanation: 'Lower pH indicates exponentially higher [H⁺(aq)] concentration (pH = 2 is 1000× more acidic than pH = 5).'
      },
      {
        id: 'c2-q5',
        type: 'Competency / Case',
        question: 'A farmer tests soil pH as 4.8 and wants to grow a crop thriving at pH 7.0. Which substance should be mixed into the soil?',
        options: ['Ammonium sulphate', 'Calcium hydroxide (slaked lime)', 'Copper sulphate', 'Dilute hydrochloric acid'],
        correctIndex: 1,
        explanation: 'Acidic soil (pH 4.8) is neutralised using a basic substance like quicklime, slaked lime, or chalk.'
      }
    ]
  },
  {
    id: 3,
    title: 'Metals and Non-metals',
    unit: 'Chemistry',
    unitCode: 'Unit I: Chemical Substances — Nature and Behaviour',
    ncertRef: 'NCERT Class 10 Science · Chapter 3',
    weightage: '7–8 Marks',
    bigPicture: [
      'Metals are malleable, ductile, sonorous electropositive elements forming basic/amphoteric oxides; non-metals form acidic/neutral oxides.',
      'Reactivity Series governs reaction with water/acids, displacement, and extraction method (electrolysis for top, carbon reduction for middle, heating alone for bottom).',
      'Ionic compounds form by complete electron transfer, have high melting points, and conduct electricity ONLY in molten or aqueous state.',
      'Prevention of corrosion uses galvanisation (Zn coating), alloying (stainless steel, brass, bronze, solder), and anodising.'
    ],
    keySections: [
      {
        heading: 'Physical Exceptions & Chemical Reactivity',
        bullets: [
          'Key Exceptions: Mercury (liquid metal), Gallium & Caesium (melt on palm), Lithium/Na/K (soft, cut with knife), Iodine (lustrous non-metal), Diamond (hardest natural substance), Graphite (conducting non-metal).',
          'Amphoteric Oxides (react with BOTH acids and bases to give salt + water): Al₂O₃ and ZnO.',
          'Reaction with Water: K/Na react violently with cold water (H₂ catches fire); Ca floats (H₂ bubbles stick); Mg reacts with hot water; Al, Fe, Zn react ONLY with steam (3Fe + 4H₂O → Fe₃O₄ + 4H₂). Pb, Cu, Ag, Au do not react.',
          'With Dilute HNO₃: H₂ is NOT evolved (HNO₃ is a strong oxidising agent oxidising H₂ to H₂O), EXCEPT very dilute HNO₃ with Mg and Mn.'
        ]
      },
      {
        heading: 'Metallurgy (Extraction by Reactivity Tier) & Alloys',
        bullets: [
          'Low Reactivity (Hg, Cu): Roast cinnabar (2HgS + 3O₂ → 2HgO + 2SO₂), then heat HgO → Hg + O₂. Copper glance Cu₂S self-reduces on heating in air.',
          'Medium Reactivity (Zn, Fe, Pb): Roasting converts sulphide ores in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂); Calcination converts carbonate ores in limited air (ZnCO₃ → ZnO + CO₂). Reduce oxide with carbon or Thermit reaction (Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃ + Heat, used to weld railway tracks).',
          'High Reactivity (Na, Mg, Al): Electrolytic reduction of molten chlorides/oxides (Na⁺ discharged at cathode, Cl⁻ at anode). Electrolytic refining of Cu: Impure Cu = Anode, Pure thin Cu = Cathode, Acidified CuSO₄ electrolyte; noble impurities settle as Anode Mud.',
          'Alloys: Brass (Cu + Zn), Bronze (Cu + Sn), Solder (Pb + Sn — low melting point for welding wires), Stainless Steel (Fe + Ni + Cr), Amalgam (one metal is Hg).'
        ]
      }
    ],
    tables: [
      {
        title: 'Roasting vs Calcination & Extraction Methods',
        headers: ['Reactivity Tier', 'Metals', 'Conversion / Reduction Method', 'Key Equation / Note'],
        rows: [
          ['Top (Electrolysis)', 'K, Na, Ca, Mg, Al', 'Electrolytic reduction of molten salt', 'Na⁺ + e⁻ → Na (at cathode); cannot reduce with C'],
          ['Middle — Sulphide', 'ZnS, PbS', 'Roasting (excess O₂) → Carbon reduction', '2ZnS + 3O₂ —Δ→ 2ZnO + 2SO₂'],
          ['Middle — Carbonate', 'ZnCO₃', 'Calcination (limited air) → Carbon reduction', 'ZnCO₃ —Δ→ ZnO + CO₂'],
          ['Thermit Welding', 'Fe₂O₃ + Al', 'Displacement by more reactive Al', 'Fe₂O₃ + 2Al → 2Fe(molten) + Al₂O₃ + Heat'],
          ['Bottom', 'Hg, Cu, Ag, Au', 'Roasting / heating alone', 'Ag & Au exist in native state; Cu₂S + 2Cu₂O → 6Cu + SO₂']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 3.14',
        title: 'Conditions Required for Rusting of Iron',
        observation: 'Tube A (air + water): nail rusts; Tube B (boiled water + oil layer, no air): no rust; Tube C (anhydrous CaCl₂, dry air only): no rust.',
        boardTakeaway: 'Both air (oxygen) AND water (moisture) are simultaneously essential for rusting.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Solid NaCl Does Not Conduct',
        content: 'Solid ionic crystals have ions locked in a rigid electrostatic lattice—no free mobile ions! They conduct only when molten or dissolved in water.'
      },
      {
        title: 'Board Trap: Galvanisation Protection Mechanism',
        content: 'Even if the zinc coat on galvanised iron gets scratched, zinc still protects iron from rusting because zinc is MORE reactive than iron and oxidises preferentially.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Amphoteric Al₂O₃ with NaOH', expression: 'Al₂O₃ + 2NaOH → 2NaAlO₂ (Sodium aluminate) + H₂O', unitOrNote: 'Also reacts with HCl → AlCl₃' },
      { label: 'Thermit Reaction', expression: 'Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat', unitOrNote: 'Exothermic; welds cracked rails' },
      { label: 'Steam on Iron', expression: '3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)', unitOrNote: 'Reversible in closed vessel' },
      { label: 'Aqua Regia Composition', expression: 'Conc. HCl : Conc. HNO₃ = 3 : 1', unitOrNote: 'Dissolves gold & platinum' }
    ],
    diagramCues: [
      {
        title: 'Electrolytic Refining of Copper & Electron-Dot Structures',
        labelsToMark: ['Impure Cu anode (+)', 'Pure Cu cathode (−)', 'Acidified CuSO₄ soln', 'Anode mud', 'Na₂O / MgCl₂ dot structure'],
        diagramType: 'thermite'
      }
    ],
    recap30Sec: [
      'Al₂O₃ and ZnO are amphoteric oxides (react with both acids and alkalis).',
      'Mg & Mn alone give H₂ with very dilute HNO₃.',
      'Roasting = Sulphide + excess O₂; Calcination = Carbonate in limited air.',
      'Ionic solids conduct only when molten or aqueous.',
      'Galvanisation coats Fe with Zn; Solder = Pb + Sn.'
    ],
    audioTranscript:
      'Chapter 3: Metals and Non-metals. Start with NCERT physical exceptions: mercury is a liquid metal, gallium melts on your palm, iodine is a lustrous non-metal, and graphite conducts electricity. Chemically, remember the two flagship amphoteric oxides, aluminium oxide and zinc oxide, which react with both hydrochloric acid and sodium hydroxide. With water, sodium reacts violently, calcium floats as hydrogen bubbles stick to it, and iron reacts only with steam. Remember why dilute nitric acid normally gives no hydrogen with metals: it oxidises hydrogen to water, except with magnesium and manganese using very dilute nitric acid. For metallurgy, divide the reactivity series into three tiers. Top metals like sodium and aluminium are extracted by electrolytic reduction of molten salts. Middle metals like zinc are converted to oxides via roasting for sulphides in excess air, or calcination for carbonates in limited air, then reduced with carbon. The Thermit reaction uses aluminium powder to displace molten iron from ferric oxide for railway welding. Finally, ionic compounds have high melting points and conduct only when molten or dissolved in water, and rusting requires both oxygen and moisture simultaneously.',
    mcqs: [
      {
        id: 'c3-q1',
        type: 'Activity / Concept',
        question: 'In the rusting experiment (Activity 3.14), anhydrous calcium chloride is placed in test tube C in order to:',
        options: ['Supply extra oxygen', 'Absorb moisture and keep the air dry', 'Neutralise acidic gases', 'Increase iron reactivity'],
        correctIndex: 1,
        explanation: 'Anhydrous CaCl₂ acts as a drying agent to test whether iron rusts in dry air without water.'
      },
      {
        id: 'c3-q2',
        type: 'Reaction / Law',
        question: 'Which pair of oxides are amphoteric in nature?',
        options: ['Na₂O and K₂O', 'CO₂ and SO₂', 'Al₂O₃ and ZnO', 'CaO and MgO'],
        correctIndex: 2,
        explanation: 'Both Al₂O₃ and ZnO exhibit acidic and basic behaviour, reacting with both acids and strong bases.'
      },
      {
        id: 'c3-q3',
        type: 'Assertion-Reason',
        question: 'Read the Assertion and Reason carefully:',
        assertion: 'Assertion (A): Carbon cannot reduce aluminium oxide (Al₂O₃) to aluminium metal.',
        reason: 'Reason (R): Aluminium has a greater affinity for oxygen than carbon.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Highly reactive metals like Al, Na, Mg bind oxygen more strongly than carbon can displace.'
      },
      {
        id: 'c3-q4',
        type: 'Numerical / Visual',
        question: 'During electrolytic refining of copper, the pure copper strip and insoluble impurities (anode mud) are found respectively at:',
        options: [
          'Anode and bottom of cathode',
          'Cathode and below the anode',
          'Anode and dissolved in electrolyte',
          'Cathode and floating on surface'
        ],
        correctIndex: 1,
        explanation: 'Pure copper deposits at the cathode (−), while precious insoluble impurities drop below the anode (+) as anode mud.'
      },
      {
        id: 'c3-q5',
        type: 'Competency / Case',
        question: 'Element X forms an ionic chloride XCl₂ with a high melting point and conducts electricity when melted. X is most likely:',
        options: ['Carbon', 'Sulphur', 'Magnesium', 'Phosphorus'],
        correctIndex: 2,
        explanation: 'Mg (valency 2) transfers 2 electrons to two Cl atoms forming ionic MgCl₂.'
      }
    ]
  },
  {
    id: 4,
    title: 'Carbon and its Compounds',
    unit: 'Chemistry',
    unitCode: 'Unit I: Chemical Substances — Nature and Behaviour',
    ncertRef: 'NCERT Class 10 Science · Chapter 4',
    weightage: '6 Marks',
    bigPicture: [
      'Carbon forms covalent bonds by sharing valence electrons due to tetravalency (4 valence e⁻) and catenation (self-linking).',
      'Homologous series share the same functional group and general formula, with successive members differing by –CH₂– (14 u mass).',
      'Four flagship reactions: Combustion, Oxidation (alkaline KMnO₄), Addition (hydrogenation with Ni/Pd), and Substitution (CH₄ + Cl₂ in sunlight).',
      'Soaps form micelles in water via hydrophilic ionic heads and hydrophobic hydrocarbon tails, but form insoluble scum in hard water; detergents work in hard water.'
    ],
    keySections: [
      {
        heading: 'Bonding, Allotropes & Functional Groups',
        bullets: [
          'Why covalent? Forming C⁴⁺ requires huge ionisation energy; forming C⁴⁻ makes 6 protons hold 10 electrons unstably.',
          'Allotropes: Diamond (rigid 3D tetrahedral, hardest, insulator), Graphite (hexagonal layers, 1 free electron per C → conducts electricity, lubricant), Buckminsterfullerene C₆₀ (football-shaped).',
          'Hydrocarbons: Alkanes (CₙH₂ₙ₊₂, saturated, clean blue flame), Alkenes (CₙH₂ₙ, double bond), Alkynes (CₙH₂ₙ₋₂, triple bond). Unsaturated compounds burn with yellow sooty flame.',
          'Functional Groups: Halo (–Cl/–Br), Alcohol (–OH, -ol), Aldehyde (–CHO, -al), Ketone (>C=O, -one), Carboxylic acid (–COOH, -oic acid). Structural isomers share molecular formula but differ in branching (e.g. butane & isobutane).'
        ]
      },
      {
        heading: 'Ethanol, Ethanoic Acid & Soaps vs Detergents',
        bullets: [
          'Ethanol (CH₃CH₂OH): Liquid, neutral. Reacts with Na → CH₃CH₂ONa + H₂↑; heated with excess conc. H₂SO₄ at 443 K (dehydrating agent) → Ethene (CH₂=CH₂) + H₂O.',
          'Ethanoic Acid (CH₃COOH): 5–8% aqueous solution = Vinegar; pure acid freezes at 290 K ("Glacial acetic acid"). Weak acid. Reacts with Na₂CO₃/NaHCO₃ → brisk CO₂ effervescence.',
          'Esterification: CH₃COOH + CH₃CH₂OH —conc. H₂SO₄→ CH₃COOC₂H₅ (sweet-smelling ester) + H₂O. Saponification (alkaline hydrolysis): Ester + NaOH → Soap + Ethanol.',
          'Cleansing Action: Soap (RCOO⁻Na⁺) forms spherical micelles; hydrophobic tails trap oily dirt inside while ionic heads face outward into water, emulsifying dirt on agitation.'
        ]
      }
    ],
    tables: [
      {
        title: 'Four Organic Reaction Pathways (Board Focus)',
        headers: ['Reaction Type', 'Reactants & Reagent', 'Product & Observation'],
        rows: [
          ['Combustion', 'CH₄ + 2O₂', 'CO₂ + 2H₂O + Heat & Light (clean blue flame)'],
          ['Oxidation', 'CH₃CH₂OH + Alk. KMnO₄ / Acid. K₂Cr₂O₇', 'CH₃COOH (purple KMnO₄ decolourises initially)'],
          ['Addition (Hydrogenation)', 'Unsaturated oil + H₂ (Ni / Pd catalyst)', 'Saturated vegetable ghee (solid fat)'],
          ['Substitution', 'CH₄ + Cl₂ (sunlight)', 'CH₃Cl + HCl (stepwise replacement of H)'],
          ['Dehydration of Ethanol', 'C₂H₅OH —conc. H₂SO₄, 443 K→', 'CH₂=CH₂ (Ethene) + H₂O']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 4.5',
        title: 'Oxidation of Ethanol by Alkaline KMnO₄',
        observation: 'Dropwise addition of warm 5% alkaline KMnO₄ to ethanol initially loses purple colour; excess keeps pink/purple colour.',
        boardTakeaway: 'KMnO₄ acts as an oxidising agent converting ethanol to ethanoic acid.'
      },
      {
        activityId: 'Activity 4.12',
        title: 'Soap vs Detergent in Hard Water',
        observation: 'Soap forms curdy white precipitate (scum) with Ca²⁺/Mg²⁺ salts and less lather; detergent forms rich lather without scum.',
        boardTakeaway: 'Detergents are ammonium or sulphonate salts whose Ca/Mg salts remain water-soluble.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: First Member of Alkenes & Ketones',
        content: 'Alkenes start at n=2 (Ethene, C₂H₄—no "methene"). Ketones start at n=3 (Propanone, CH₃COCH₃). Always count the carbonyl carbon in the longest chain!'
      },
      {
        title: 'Board Trap: Conc. H₂SO₄ Dual Role',
        content: 'In Esterification, conc. H₂SO₄ removes water to push equilibrium forward (dehydrating + catalyst). At 443 K with ethanol alone, it dehydrates ethanol to ethene.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Dehydration to Ethene', expression: 'CH₃CH₂OH —conc. H₂SO₄, 443K→ CH₂=CH₂ + H₂O', unitOrNote: 'Conc. H₂SO₄ = dehydrating agent' },
      { label: 'Esterification', expression: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', unitOrNote: 'Sweet fruity smell (ester)' },
      { label: 'Saponification', expression: 'CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH', unitOrNote: 'Used in soap manufacture' },
      { label: 'Ethanol + Sodium', expression: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑', unitOrNote: 'Sodium ethoxide + pop gas' }
    ],
    diagramCues: [
      {
        title: 'Soap Micelle Structure & Cyclohexane/Benzene Electron Dot',
        labelsToMark: ['Hydrophilic ionic head (Na⁺)', 'Hydrophobic hydrocarbon tail', 'Oil/grease droplet', 'Benzene C₆H₆ alternating double bonds'],
        diagramType: 'soap-micelle'
      }
    ],
    recap30Sec: [
      'Carbon bonds covalently via catenation & tetravalency; CH₂ = 14 u difference in homologous series.',
      'Alkanes = blue flame; Alkenes/Alkynes = yellow sooty flame & undergo addition with H₂/Ni.',
      'Alk. KMnO₄ oxidises Ethanol → Ethanoic acid.',
      'Conc. H₂SO₄ at 443 K dehydrates Ethanol → Ethene.',
      'Ester + NaOH → Soap + Alcohol (Saponification); Detergent works in hard water.'
    ],
    audioTranscript:
      'Chapter 4: Carbon and its Compounds. Carbon forms covalent bonds because gaining or losing four electrons is energetically unfavourable. Its two superpowers are tetravalency and catenation. Successive members of a homologous series differ by a CH₂ group and fourteen atomic mass units, sharing chemical properties while physical properties grade smoothly. For hydrocarbons, alkanes are saturated and burn with a clean blue flame, whereas alkenes and alkynes are unsaturated, burn with a sooty yellow flame, and undergo addition hydrogenation with nickel catalyst to form saturated fats. Master two hallmark compounds: Ethanol and Ethanoic Acid. Ethanol reacts with sodium to release hydrogen, is oxidised to ethanoic acid by warm alkaline potassium permanganate, and dehydrates to ethene when heated with concentrated sulphuric acid at 443 Kelvin. Ethanoic acid, known as glacial acetic acid when pure, reacts with ethanol in acid to yield sweet-smelling esters; hydrolysing that ester with sodium hydroxide gives soap via saponification. Finally, remember soap micelles trap grease inside hydrophobic tails, while detergents prevent insoluble calcium or magnesium scum in hard water.',
    mcqs: [
      {
        id: 'c4-q1',
        type: 'Activity / Concept',
        question: 'When ethanoic acid is added to sodium hydrogencarbonate in a test tube, brisk effervescence is seen due to evolution of:',
        options: ['H₂ gas', 'CO₂ gas', 'CO gas', 'CH₄ gas'],
        correctIndex: 1,
        explanation: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑ (turns lime water milky).'
      },
      {
        id: 'c4-q2',
        type: 'Reaction / Law',
        question: 'Heating ethanol with excess concentrated sulphuric acid at 443 K produces:',
        options: ['Ethane', 'Ethene', 'Ethanoic acid', 'Ethyl ethanoate'],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ acts as a dehydrating agent, removing H₂O to form unsaturated ethene (C₂H₄).'
      },
      {
        id: 'c4-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason:',
        assertion: 'Assertion (A): Detergents are effective cleansing agents even in hard water.',
        reason: 'Reason (R): The calcium and magnesium salts formed by detergents are soluble in water and do not form scum.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Unlike soaps, sulphonate/ammonium detergents do not precipitate with Ca²⁺ or Mg²⁺ ions.'
      },
      {
        id: 'c4-q4',
        type: 'Numerical / Visual',
        question: 'How many covalent bonds are present in one molecule of pentane (C₅H₁₂)?',
        options: ['12', '15', '16', '17'],
        correctIndex: 2,
        explanation: 'Pentane has 4 C–C single bonds and 12 C–H single bonds = 16 covalent bonds.'
      },
      {
        id: 'c4-q5',
        type: 'Competency / Case',
        question: 'An organic compound A (C₂H₆O) turns acidified K₂Cr₂O₇ from orange to green giving compound B (C₂H₄O₂). Warming A and B with conc. H₂SO₄ yields a fruity liquid C. Identify C:',
        options: ['Ethene', 'Ethyl ethanoate', 'Propanone', 'Sodium ethoxide'],
        correctIndex: 1,
        explanation: 'A is ethanol, B is ethanoic acid, and esterification forms ethyl ethanoate (CH₃COOC₂H₅).'
      }
    ]
  }
];
