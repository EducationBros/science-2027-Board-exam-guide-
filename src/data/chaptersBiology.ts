import { ChapterData } from '../types/curriculum';

export const BIOLOGY_CHAPTERS: ChapterData[] = [
  {
    id: 5,
    title: 'Life Processes',
    unit: 'Biology',
    unitCode: 'Unit II: World of Living',
    ncertRef: 'NCERT Class 10 Science · Chapter 5',
    weightage: '8–9 Marks',
    bigPicture: [
      'Four essential life processes maintain living organisation: Nutrition, Respiration, Transportation, and Excretion.',
      'Photosynthesis converts solar energy into glucose in chloroplasts; desert plants store CO₂ at night as an intermediate.',
      'Double circulation in humans keeps oxygenated and deoxygenated blood separate in a 4-chambered heart for high energy efficiency.',
      'Nephrons filter blood via glomerular filtration and selective tubular reabsorption; xylem moves water upward via transpirational pull.'
    ],
    keySections: [
      {
        heading: 'Nutrition (Autotrophic & Human Alimentary Canal)',
        bullets: [
          'Photosynthesis: 6CO₂ + 12H₂O —Chlorophyll/Sunlight→ C₆H₁₂O₆ + 6O₂ + 6H₂O. Steps: light absorption → photolysis of H₂O into H₂ & O₂ → reduction of CO₂ to carbohydrates.',
          'Stomata open when guard cells absorb water and swell; close when flaccid. Amoeba uses pseudopodia → food vacuole.',
          'Human Digestion: Mouth (Salivary amylase: starch → maltose); Stomach (HCl kills germs + activates Pepsin for proteins; Mucus protects wall); Small Intestine (complete digestion via Bile from liver [emulsifies fats + makes chyme alkaline], Pancreatic juice [Trypsin → proteins, Lipase → emulsified fats, Amylase], and Intestinal enzymes → amino acids, glucose, fatty acids + glycerol); Villi absorb nutrients.'
        ]
      },
      {
        heading: 'Respiration, Transportation & Excretion',
        bullets: [
          'Glucose (6C) → Pyruvate (3C) in cytoplasm. Three pathways: Yeast anaerobic → Ethanol + CO₂ + 2ATP; Muscle lack of O₂ → Lactic acid + 2ATP (cramps); Mitochondria aerobic → CO₂ + H₂O + 38ATP.',
          'Alveoli provide large moist vascularised surface for diffusion. Haemoglobin carries O₂; CO₂ travels mostly dissolved in blood plasma.',
          'Heart: Pulmonary vein brings O₂ blood to Left Atrium → Left Ventricle (thickest muscular wall) → Aorta → Body. Vena cava brings CO₂ blood to Right Atrium → Right Ventricle → Pulmonary artery → Lungs. Arteries (thick elastic walls, no valves); Veins (thin walls, valves prevent backflow). Lymph drains tissue fluid and transports digested fats.',
          'Plants: Xylem (dead vessels/tracheids; unidirectional upward via root pressure + transpirational pull); Phloem (living sieve tubes + companion cells; bidirectional translocation using ATP).'
        ]
      }
    ],
    tables: [
      {
        title: 'Digestive Enzymes & Three Pyruvate Pathways',
        headers: ['Organ / Pathway', 'Enzyme / Condition', 'Substrate / Input', 'Final Product'],
        rows: [
          ['Mouth (Saliva)', 'Salivary amylase (pH ~6.8)', 'Starch', 'Maltose (simple sugar)'],
          ['Stomach', 'Pepsin (acidic via HCl)', 'Proteins', 'Peptones / Peptides'],
          ['Small Intestine (Pancreas)', 'Trypsin & Lipase (alkaline via Bile)', 'Proteins & Emulsified fats', 'Amino acids; Fatty acids + Glycerol'],
          ['Yeast Fermentation', 'Absence of O₂', 'Pyruvate (3C)', 'Ethanol (2C) + CO₂ + Energy'],
          ['Muscle Cells (Sprint)', 'Lack of O₂', 'Pyruvate (3C)', 'Lactic acid (3C) + Energy (cramps)'],
          ['Mitochondria', 'Presence of O₂', 'Pyruvate (3C)', 'CO₂ + H₂O + High Energy (ATP)']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 5.1 & 5.2',
        title: 'Chlorophyll & CO₂ Necessity for Photosynthesis',
        observation: 'Variegated leaf (Croton) boiled in alcohol turns blue-black with iodine only in green patches. Bell-jar leaf with KOH (absorbs CO₂) fails iodine starch test.',
        boardTakeaway: 'Alcohol bath removes chlorophyll; KOH absorbs CO₂; Iodine turns starch blue-black.'
      },
      {
        activityId: 'Activity 5.4',
        title: 'CO₂ in Exhaled Air',
        observation: 'Blowing exhaled air through a tube into lime water turns it milky much faster than pumping atmospheric air via a pichkari.',
        boardTakeaway: 'Exhaled air has ~4% CO₂ vs ~0.04% in atmospheric air.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Pulmonary Artery & Pulmonary Vein',
        content: 'Pulmonary ARTERY carries DEOXYGENATED blood (heart → lungs), while Pulmonary VEIN carries OXYGENATED blood (lungs → heart). Never define arteries/veins by oxygen content; define by direction from/to heart!'
      },
      {
        title: 'Board Trap: Rings of Cartilage & Ventricle Thickness',
        content: 'Trachea has C-shaped rings of cartilage to prevent collapse when air is absent. Left ventricle has thicker walls than atria because it pumps blood to the entire body under high pressure.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Photosynthesis Balanced Equation', expression: '6CO₂ + 12H₂O —Sunlight/Chlorophyll→ C₆H₁₂O₆ + 6O₂ + 6H₂O', unitOrNote: 'O₂ comes from H₂O photolysis' },
      { label: 'Phloem Translocation', expression: 'Sucrose loaded into phloem using ATP → osmotic water entry → pressure flow', unitOrNote: 'Bidirectional movement' },
      { label: 'Normal Human Blood Pressure', expression: '120 / 80 mm Hg (Systolic / Diastolic)', unitOrNote: 'Measured by Sphygmomanometer' }
    ],
    diagramCues: [
      {
        title: 'Nephron Structure & Human Double Circulation',
        labelsToMark: ['Bowman’s capsule', 'Glomerulus', 'Tubular reabsorption region', 'Collecting duct', 'Aorta / Vena cava / Left & Right chambers'],
        diagramType: 'nephron'
      }
    ],
    recap30Sec: [
      'KOH absorbs CO₂; Iodine tests starch (blue-black).',
      'Bile has no enzymes—it emulsifies fats and makes food alkaline.',
      'Pyruvate → Ethanol + CO₂ (yeast); Lactic acid (muscles); CO₂ + H₂O (mitochondria).',
      'Left ventricle pumps oxygenated blood to body; fish have 2-chambered heart (single circulation).',
      'Xylem = upward water via transpiration; Phloem = ATP-driven bidirectional food translocation.'
    ],
    audioTranscript:
      'Chapter 5: Life Processes. Let us walk through the four pillars of biology: nutrition, respiration, transport, and excretion. In photosynthesis, chloroplasts absorb light to split water and reduce carbon dioxide into glucose. Remember the NCERT bell-jar experiment: potassium hydroxide absorbs carbon dioxide, so the leaf fails the iodine starch test. In human digestion, salivary amylase starts starch breakdown; gastric HCl activates pepsin for proteins; liver bile has no enzymes, yet emulsifies fats and makes chyme alkaline so pancreatic trypsin and lipase can complete digestion inside the small intestine, where villi absorb nutrients. For respiration, glucose splits into pyruvate in the cytoplasm. Without oxygen, yeast forms ethanol and carbon dioxide; in fatigued muscles, lack of oxygen produces lactic acid causing cramps; inside mitochondria with oxygen, complete oxidation yields maximum ATP. In the four-chambered human heart, double circulation prevents oxygenated and deoxygenated blood from mixing, with the thick-walled left ventricle pumping blood through the aorta. Finally, xylem moves water upward via transpirational pull, phloem translocates sucrose using ATP, and kidney nephrons filter blood in Bowman’s capsule while selectively reabsorbing glucose, amino acids, salts, and water.',
    mcqs: [
      {
        id: 'c5-q1',
        type: 'Activity / Concept',
        question: 'In the variegated leaf starch test (Activity 5.1), why is the leaf boiled in alcohol inside a water bath before adding iodine?',
        options: [
          'To dissolve starch into alcohol',
          'To remove green chlorophyll safely without catching fire',
          'To open stomatal pores',
          'To convert glucose into cellulose'
        ],
        correctIndex: 1,
        explanation: 'Boiling in alcohol decolourises the leaf by extracting chlorophyll so the blue-black iodine colour is clearly visible; water bath prevents alcohol ignition.'
      },
      {
        id: 'c5-q2',
        type: 'Reaction / Law',
        question: 'Which enzyme works in an alkaline medium to emulsified fat molecules in the small intestine?',
        options: ['Pepsin', 'Salivary amylase', 'Lipase', 'Mucus'],
        correctIndex: 2,
        explanation: 'Pancreatic lipase breaks down bile-emulsified fats into fatty acids and glycerol in alkaline pH.'
      },
      {
        id: 'c5-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Ventricles have thicker muscular walls than atria.',
        reason: 'Reason (R): Ventricles have to pump blood into various organs under high pressure.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Atria only push blood into adjacent ventricles, whereas ventricles pump blood to lungs and systemic organs.'
      },
      {
        id: 'c5-q4',
        type: 'Numerical / Visual',
        question: 'In a healthy nephron, which substance present in the initial glomerular filtrate is almost 100% selectively reabsorbed along the tubule?',
        options: ['Urea', 'Uric acid', 'Glucose and amino acids', 'Excess creatinine'],
        correctIndex: 2,
        explanation: 'Useful substances like glucose, amino acids, salts, and major water are selectively reabsorbed.'
      },
      {
        id: 'c5-q5',
        type: 'Competency / Case',
        question: 'During a 400m sprint, an athlete develops sudden calf muscle cramps. Which biochemical shift occurred in muscle cells?',
        options: [
          'Pyruvate converted to ethanol and CO₂',
          'Pyruvate converted to lactic acid due to oxygen shortage',
          'Glucose converted directly to urea',
          'Excess ATP triggered nerve block'
        ],
        correctIndex: 1,
        explanation: 'Anaerobic breakdown of pyruvate in oxygen-deprived muscle cells accumulates lactic acid.'
      }
    ]
  },
  {
    id: 6,
    title: 'Control and Coordination',
    unit: 'Biology',
    unitCode: 'Unit II: World of Living',
    ncertRef: 'NCERT Class 10 Science · Chapter 6',
    weightage: '5–6 Marks',
    bigPicture: [
      'Animals coordinate via fast electrical-chemical Nervous System signals and slower blood-borne Endocrine hormones.',
      'Reflex arcs bypass conscious brain thinking via the spinal cord for instant survival withdrawal from danger.',
      'Plants lack nerves; they show rapid nastic movement (Mimosa pudica turgor change) and directional tropic growth mediated by Auxin.',
      'Hormone secretion is regulated by Feedback Mechanisms (e.g., high blood sugar triggers insulin; low sugar stops it).'
    ],
    keySections: [
      {
        heading: 'Neuron, Synapse, Reflex Arc & Human Brain',
        bullets: [
          'Impulse Path: Dendrite (receives stimulus) → Cell body → Axon → Nerve ending → Synapse (electrical impulse triggers neurotransmitter release across microscopic gap to next dendrite—ensuring unidirectional flow).',
          'Reflex Arc: Receptor → Sensory neuron → Spinal cord (Relay neuron) → Motor neuron → Effector (muscle/gland). Brain still receives information afterwards.',
          'Human Brain (protected by cranium + CSF): Forebrain (Cerebrum: thinking, memory, voluntary actions, sensory interpretation); Midbrain (involuntary head/eye reflexes); Hindbrain (Pons: respiration regulation; Cerebellum: posture, balance, precision walking; Medulla oblongata: BP, salivation, vomiting).'
        ]
      },
      {
        heading: 'Plant Hormones & Human Endocrine System',
        bullets: [
          'Plant Tropisms: Phototropism (shoot +ve, Auxin diffuses to shady side stimulating cell elongation so shoot bends toward light); Geotropism (root +ve, shoot -ve); Hydrotropism; Chemotropism (pollen tube growth toward ovule); Thigmotropism (tendril coiling).',
          'Phytohormones: Auxin (cell elongation), Gibberellin (stem growth), Cytokinin (cell division in fruits/seeds), Abscisic Acid (growth inhibitor, wilting of leaves).',
          'Endocrine Glands: Pituitary (Growth Hormone — deficiency: dwarfism, excess: gigantism); Thyroid (Thyroxine needs Iodine — regulates carbohydrate/protein/fat metabolism; deficiency causes goitre); Pancreas (Insulin lowers blood sugar; deficiency causes diabetes); Adrenal (Adrenaline prepares fight/flight: ↑ heartbeat, ↑ breathing, blood diverted to skeletal muscles); Testes (Testosterone); Ovaries (Oestrogen).'
        ]
      }
    ],
    tables: [
      {
        title: 'Human Brain Regions & Major Endocrine Hormones',
        headers: ['Structure / Hormone', 'Source / Part', 'Primary Function / Disorder if Imbalanced'],
        rows: [
          ['Cerebrum (Forebrain)', 'Largest brain region', 'Thinking, memory, reasoning, voluntary control'],
          ['Cerebellum (Hindbrain)', 'Below cerebrum', 'Body posture, balance, precision (riding bicycle)'],
          ['Medulla (Hindbrain)', 'Brainstem base', 'Involuntary BP, salivation, vomiting'],
          ['Thyroxine', 'Thyroid gland (needs Iodine)', 'Regulates metabolism; lack of iodine → Goitre (swollen neck)'],
          ['Insulin', 'Pancreas', 'Lowers blood glucose; deficiency → Diabetes mellitus'],
          ['Adrenaline', 'Adrenal glands', 'Emergency response: ↑ heart rate, ↑ oxygen to muscles']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 6.2',
        title: 'Phototropism & Geotropism in Potted Plant',
        observation: 'Potted plant in box open on one side bends toward light; when tilted horizontally, shoot grows upward (-ve geotropic) and roots grow downward (+ve geotropic).',
        boardTakeaway: 'Auxin accumulates on the shaded side of the stem, elongating shaded cells faster to bend the shoot toward light.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Cerebrum vs Cerebellum',
        content: 'Do NOT confuse Cerebrum (forebrain: thinking & memory) with Cerebellum (hindbrain: posture & balance). Both start with "Cereb-" and frequently appear as 1-mark traps!'
      },
      {
        title: 'Board Trap: Mimosa vs Tendril Movement',
        content: 'Touch-me-not (Mimosa pudica) leaf folding is growth-independent (rapid water/turgor change), whereas pea tendril coiling is growth-dependent (slow auxin-mediated cell division/elongation).'
      }
    ],
    equationsAndFormulas: [
      { label: 'Synapse Signal Conversion', expression: 'Electrical Impulse → Chemical Neurotransmitter → Electrical Impulse', unitOrNote: 'Ensures one-way flow' },
      { label: 'Feedback Loop Example', expression: '↑ Blood Glucose → Pancreas secretes Insulin → Cells take up Glucose → ↓ Glucose → Insulin stops', unitOrNote: 'Homeostasis feedback' }
    ],
    diagramCues: [
      {
        title: 'Reflex Arc & Neuron Structure',
        labelsToMark: ['Receptors in skin', 'Sensory neuron', 'Spinal cord (Relay neuron)', 'Motor neuron', 'Effector muscle'],
        diagramType: 'reflex-arc'
      }
    ],
    recap30Sec: [
      'Impulse path: Dendrite → Cell body → Axon → Synapse (chemical gap).',
      'Reflex arc routes through spinal cord for instant protection.',
      'Cerebellum = balance/posture; Medulla = BP/salivation/vomiting; Cerebrum = thinking.',
      'Auxin elongates shaded stem cells → positive phototropism; Abscisic acid = wilting.',
      'Iodine makes Thyroxine; Pancreas makes Insulin; Adrenaline drives fight-or-flight.'
    ],
    audioTranscript:
      'Chapter 6: Control and Coordination. Living organisms respond to stimuli through two systems: fast nervous signalling and sustained hormonal regulation. In a neuron, the dendrite receives a stimulus, converts it into an electrical impulse along the axon, and releases chemical neurotransmitters across the synapse to trigger the next neuron—ensuring strictly one-way signal flow. When touching a hot object, the reflex arc travels from skin receptors via a sensory neuron to the spinal cord relay neuron and immediately out through a motor neuron to the arm effector muscle, saving precious milliseconds before the brain processes pain. Inside the human brain, the cerebrum handles thinking and memory, while the hindbrain houses the cerebellum for posture and balance, and the medulla for involuntary blood pressure, salivation, and vomiting. In plants, touch-me-not leaves fold rapidly via water turgor changes without growth, whereas directional tropisms depend on growth. Auxin diffuses to the shaded side of a shoot, elongating those cells so the stem bends toward sunlight. Finally, remember endocrine feedback: iodine is needed for thyroxine to prevent goitre, insulin lowers blood glucose, and adrenaline surges during emergencies to divert oxygen-rich blood to skeletal muscles.',
    mcqs: [
      {
        id: 'c6-q1',
        type: 'Activity / Concept',
        question: 'In a potted plant placed near a window, the shoot bends toward sunlight because:',
        options: [
          'Auxin accumulates on the illuminated side and slows growth',
          'Auxin diffuses toward the shady side and stimulates greater cell elongation there',
          'Abscisic acid concentrates at the tip',
          'Roots pull the stem toward moisture'
        ],
        correctIndex: 1,
        explanation: 'Higher auxin concentration on the shaded side causes faster cell elongation, bending the stem toward light.'
      },
      {
        id: 'c6-q2',
        type: 'Reaction / Law',
        question: 'Which part of the human brain is responsible for maintaining posture and balance while walking in a straight line?',
        options: ['Cerebrum', 'Medulla', 'Cerebellum', 'Pons'],
        correctIndex: 2,
        explanation: 'The cerebellum in the hindbrain coordinates precision voluntary movements, posture, and equilibrium.'
      },
      {
        id: 'c6-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason:',
        assertion: 'Assertion (A): Nerve impulses always travel in one direction across a synapse.',
        reason: 'Reason (R): Neurotransmitters are released only from the axon terminal of the pre-synaptic neuron and bind to receptors on the next dendrite.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Chemical vesicles exist only at axon terminals, enforcing unidirectional transmission.'
      },
      {
        id: 'c6-q4',
        type: 'Numerical / Visual',
        question: 'Select the correct sequential pathway of a spinal reflex arc:',
        options: [
          'Effector → Motor neuron → Brain → Sensory neuron → Receptor',
          'Receptor → Sensory neuron → Spinal cord → Motor neuron → Effector',
          'Receptor → Motor neuron → Spinal cord → Sensory neuron → Effector',
          'Sensory neuron → Receptor → Spinal cord → Effector → Motor neuron'
        ],
        correctIndex: 1,
        explanation: 'Stimulus enters receptor → sensory neuron → spinal cord (relay) → motor neuron → effector muscle.'
      },
      {
        id: 'c6-q5',
        type: 'Competency / Case',
        question: 'People living in hilly regions with iodine-deficient water often develop a swollen neck. Which hormone deficiency causes this?',
        options: ['Insulin', 'Growth hormone', 'Thyroxine', 'Adrenaline'],
        correctIndex: 2,
        explanation: 'Iodine is essential for thyroid gland synthesis of thyroxine; deficiency leads to goitre.'
      }
    ]
  },
  {
    id: 7,
    title: 'How do Organisms Reproduce?',
    unit: 'Biology',
    unitCode: 'Unit II: World of Living',
    ncertRef: 'NCERT Class 10 Science · Chapter 7',
    weightage: '6–7 Marks',
    bigPicture: [
      'Reproduction relies on DNA copying; slight errors during DNA replication create variations essential for species survival in changing environments.',
      'Asexual modes (Fission, Fragmentation, Regeneration, Budding, Vegetative propagation, Spore formation) produce genetically similar offspring rapidly.',
      'Sexual reproduction combines haploid gametes from two parents via meiosis, restoring chromosome number and maximising variation.',
      'Flowering plants use double-pollen-tube fertilisation; humans reproduce via internal fertilisation, placenta nutrition, and regulated reproductive health.'
    ],
    keySections: [
      {
        heading: 'Asexual Reproduction & Vegetative Propagation',
        bullets: [
          'Binary Fission: Amoeba (any plane), Leishmania (definite longitudinal plane due to whip-like flagellum). Multiple Fission: Plasmodium (malaria parasite) divides into many daughter cells inside a cyst.',
          'Fragmentation (Spirogyra breaks into pieces that grow into new individuals) vs Regeneration (Planaria, Hydra—specialised cells proliferate; NOT true reproduction for all animals).',
          'Budding (Hydra, Yeast); Spore Formation (Rhizopus bread mould—sporangia release thick-walled spores that survive dry conditions until moist surface arrives).',
          'Vegetative Propagation (Bryophyllum leaf-notch buds, Rose, Banana): Produces flowers/fruits earlier, preserves parental traits, propagates seedless plants.'
        ]
      },
      {
        heading: 'Sexual Reproduction in Plants & Humans',
        bullets: [
          'Flower Parts: Sepals, Petals, Stamen (Anther + Filament = male), Pistil/Carpel (Stigma + Style + Ovary containing ovules = female). Unisexual (papaya, watermelon); Bisexual (hibiscus, mustard).',
          'Post-Fertilisation in Plants: Pollen tube carries male germ cell down style to ovule → Zygote → Embryo; Ovule → Seed (plumule = future shoot, radicle = future root, cotyledon = food store); Ovary → Fruit.',
          'Human Male: Testes (outside body in scrotum at 2–3°C lower temp for sperm formation; secrete testosterone), Vas deferens, Seminal vesicles + Prostate (nutritive fluid + transport), Urethra. Female: Ovaries (egg + oestrogen), Oviduct/Fallopian tube (SITE OF FERTILISATION), Uterus (implantation; Placenta disc exchanges O₂/nutrients & wastes between mother and embryo).',
          'Contraception: Mechanical barrier (condom—also prevents STDs like HIV/syphilis/gonorrhoea), Hormonal pills (alter hormone balance to stop ovulation), IUCD (Copper-T—prevents implantation), Surgical (Vasectomy/Tubectomy).'
        ]
      }
    ],
    tables: [
      {
        title: 'Asexual Modes & Human Reproductive Anatomy',
        headers: ['Organism / Structure', 'Mode / Site Function', 'Key Board Distinction'],
        rows: [
          ['Leishmania vs Amoeba', 'Longitudinal vs Irregular binary fission', 'Leishmania has a whip-like flagellum fixing division plane'],
          ['Spirogyra vs Planaria', 'Fragmentation vs Regeneration', 'Regeneration requires specialised cells after injury'],
          ['Rhizopus (Bread mould)', 'Spore formation in sporangia', 'Thick-walled spores survive harsh dry conditions'],
          ['Oviduct (Fallopian tube)', 'Site of fertilisation in human female', 'Sperm meets ovum here; zygote divides before implanting in uterus'],
          ['Placenta', 'Disc-like tissue in uterine wall', 'Villi on embryo side + blood spaces on mother side for O₂/glucose/waste exchange'],
          ['Condom vs Copper-T', 'Barrier vs IUCD', 'Only barrier method (condom) protects against sexually transmitted infections']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 7.2',
        title: 'Rhizopus (Bread Mould) Growth',
        observation: 'Moist slice of bread kept in cool dark place develops thread-like hyphae with tiny black knob-like sporangia.',
        boardTakeaway: 'Hyphae are non-reproductive threads; blob-on-a-stick sporangia hold reproductive spores.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Site of Fertilisation vs Implantation',
        content: 'Fertilisation ALWAYS occurs in the OVIDUCT (Fallopian tube), NOT the uterus. Implantation of the growing embryo occurs in the thickened UTERUS lining.'
      },
      {
        title: 'Board Trap: DNA Copying Accuracy',
        content: 'Why is DNA copying not 100% identical? Subtle biochemical variations occur, ensuring that if a niche temperature or water level shifts abruptly, some variants survive!'
      }
    ],
    equationsAndFormulas: [
      { label: 'Post-Fertilisation Plant Fate', expression: 'Ovule → Seed  |  Ovary → Fruit  |  Zygote → Embryo', unitOrNote: 'Petals/sepals usually fall off' },
      { label: 'Gamete Chromosome Restoration', expression: 'Male Gamete (n=23) + Female Gamete (n=23) → Zygote (2n=46)', unitOrNote: 'Meiosis halves chromosome count' }
    ],
    diagramCues: [
      {
        title: 'Longitudinal Section of Flower & Pollen Germination on Stigma',
        labelsToMark: ['Anther & Filament', 'Stigma, Style, Ovary', 'Pollen tube', 'Ovule / Egg cell', 'Plumule & Radicle in germinating seed'],
        diagramType: 'flower-ls'
      }
    ],
    recap30Sec: [
      'Variation during DNA copying ensures species survival across changing environments.',
      'Leishmania = longitudinal binary fission; Plasmodium = multiple fission; Rhizopus = spores.',
      'Post-fertilisation: Ovule → Seed, Ovary → Fruit; Plumule = shoot, Radicle = root.',
      'Testes sit in scrotum for 2–3°C lower temp; Fertilisation = Oviduct; Nutrition = Placenta.',
      'Condom prevents both pregnancy and STDs; Vasectomy/Tubectomy are permanent surgical blocks.'
    ],
    audioTranscript:
      'Chapter 7: How do Organisms Reproduce? Reproduction creates new individuals by copying DNA. Biochemical DNA copying is not completely exact, and these subtle variations allow a population to survive sudden environmental shifts. Under asexual reproduction, Amoeba splits in any plane, while Leishmania divides in a definite longitudinal orientation due to its flagellum. Plasmodium performs multiple fission inside a cyst, Planaria exhibits regeneration, and Rhizopus bread mould reproduces via thick-walled spores in sporangia. Vegetative propagation in Bryophyllum or banana produces faster flowering and preserves parent traits. In flowering plants, pollen grains land on the stigma and grow a pollen tube down the style to the ovule. After fertilisation, the ovule turns into the seed containing the plumule for the future shoot and radicle for the future root, while the ovary ripens into the fruit. In humans, testes lie in the scrotum to stay two to three degrees cooler than body temperature for sperm production. Fertilisation takes place in the oviduct, the embryo implants in the uterus, and the placenta exchanges oxygen, glucose, and wastes. Remember contraception: condoms uniquely guard against both pregnancy and sexually transmitted infections.',
    mcqs: [
      {
        id: 'c7-q1',
        type: 'Activity / Concept',
        question: 'On a moist piece of bread, thread-like structures called hyphae bear tiny blob-on-a-stick sporangia that release:',
        options: ['Gametes', 'Buds', 'Spores', 'Zygotes'],
        correctIndex: 2,
        explanation: 'Rhizopus sporangia produce thick-walled asexual spores capable of surviving dry periods.'
      },
      {
        id: 'c7-q2',
        type: 'Reaction / Law',
        question: 'After fertilisation in a flowering plant, the ovule and ovary respectively develop into:',
        options: ['Fruit and Seed', 'Seed and Fruit', 'Embryo and Plumule', 'Pollen and Stigma'],
        correctIndex: 1,
        explanation: 'Ovule develops a tough coat to become the seed, while the ovary grows and ripens into the fruit.'
      },
      {
        id: 'c7-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Human testes are located outside the abdominal cavity inside the scrotum.',
        reason: 'Reason (R): Sperm formation requires a temperature 2–3°C lower than normal internal body temperature.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Scrotal positioning keeps testes cooler for healthy spermatogenesis.'
      },
      {
        id: 'c7-q4',
        type: 'Numerical / Visual',
        question: 'In a germinating dicot seed, the parts labelled plumule and radicle give rise respectively to:',
        options: ['Future root and future shoot', 'Future shoot and future root', 'Cotyledon and seed coat', 'Flower and fruit'],
        correctIndex: 1,
        explanation: 'Plumule develops into the shoot system; radicle develops into the root system.'
      },
      {
        id: 'c7-q5',
        type: 'Competency / Case',
        question: 'Which contraceptive method prevents both unwanted pregnancy and transmission of bacterial/viral STDs like syphilis or HIV?',
        options: ['Oral hormonal pills', 'Copper-T (IUCD)', 'Condom (mechanical barrier)', 'Tubectomy'],
        correctIndex: 2,
        explanation: 'Barrier methods physically prevent fluid exchange, blocking both sperm and pathogens.'
      }
    ]
  },
  {
    id: 8,
    title: 'Heredity',
    unit: 'Biology',
    unitCode: 'Unit II: World of Living',
    ncertRef: 'NCERT Class 10 Science · Chapter 8 (Rationalised: Evolution Excluded)',
    weightage: '4–5 Marks',
    bigPicture: [
      'Strictly per 2026–27 CBSE Rationalised Syllabus: Focus exclusively on Heredity, Mendel’s Laws, Gene-Protein expression, and Sex Determination (Evolution is deleted).',
      'Asexual reproduction yields very little variation; sexual reproduction mixes two parental DNA sets generating wide diversity.',
      'Mendel’s Monohybrid Cross gives 3:1 phenotypic and 1:2:1 genotypic F₂ ratio; Dihybrid Cross gives 9:3:3:1 showing Independent Assortment.',
      'In humans, sex is genetically determined by the father’s sperm (X or Y chromosome), never by the mother (XX).'
    ],
    keySections: [
      {
        heading: 'Mendel’s Experiments & Trait Expression',
        bullets: [
          'Why Pea (Pisum sativum)? Distinct contrasting traits (Tall/Dwarf, Round/Wrinkled, Yellow/Green), short life cycle, easy self- and cross-pollination.',
          'Monohybrid Cross (TT × tt): F₁ = all Tt (Tall — Law of Dominance). Selfing F₁ (Tt × Tt) → F₂ = 1 TT : 2 Tt : 1 tt (Genotypic 1:2:1; Phenotypic 3 Tall : 1 Dwarf).',
          'Dihybrid Cross (RRYY × rryy): F₁ = all RrYy (Round Yellow). Selfing F₁ → F₂ = 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green (9:3:3:1). Proves traits are inherited independently!',
          'How Genes Control Traits: Cellular DNA section (gene) codes for an enzyme/protein. More efficient enzyme → more growth hormone → Tall plant.'
        ]
      },
      {
        heading: 'Sex Determination Mechanisms',
        bullets: [
          'Environmental Sex Determination: Reptiles like turtles (high incubation temp → female) and crocodiles/lizards (temp decides sex); Snails can change sex.',
          'Human Genetic Sex Determination: Females have XX (all ova carry X); Males have XY (50% sperm carry X, 50% carry Y). XX = Girl, XY = Boy. Father solely determines biological sex with 50:50 probability.'
        ]
      }
    ],
    tables: [
      {
        title: 'Mendel’s Cross Ratios & Human Sex Determination',
        headers: ['Cross / System', 'Parents', 'F₁ Generation', 'F₂ / Offspring Ratio'],
        rows: [
          ['Monohybrid (Height)', 'TT × tt', '100% Tt (Tall)', '3 Tall : 1 Dwarf (Phenotypic) | 1:2:1 (Genotypic)'],
          ['Dihybrid (Seed shape & colour)', 'RRYY × rryy', '100% RrYy (Round Yellow)', '9 : 3 : 3 : 1 (Independent assortment)'],
          ['Human Sex Inheritance', 'Mother (XX) × Father (XY)', 'Ova: X | Sperm: X or Y', '50% XX (Female) : 50% XY (Male)']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'NCERT Case Analysis',
        title: 'Blood Group Inheritance Problem',
        observation: 'Father has blood group A (IᴬIᴼ or IᴬIᴬ) and Mother has O (IᴼIᴼ); child has blood group O (IᴼIᴼ).',
        boardTakeaway: 'Because recessive O requires two Iᴼ alleles, father must be heterozygous IᴬIᴼ, and Iᴬ is dominant over Iᴼ.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: 2026–27 Syllabus Boundary',
        content: 'Do NOT waste time writing Darwin’s Evolution, Speciation, Homologous/Analogous organs, or Fossils—those sections remain DELETED from Chapter 8 for 2027 Boards!'
      },
      {
        title: 'Board Trap: Phenotypic vs Genotypic Ratio',
        content: 'Always check whether the Board question asks for F₂ Phenotypic ratio (3:1) or Genotypic ratio (1:2:1). Confusing them loses 1 full mark.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Monohybrid F₂ Ratio', expression: 'Phenotypic = 3 : 1  |  Genotypic = 1 (TT) : 2 (Tt) : 1 (tt)', unitOrNote: 'TT × tt → F₁ Tt' },
      { label: 'Dihybrid F₂ Ratio', expression: '9 (R_Y_) : 3 (R_yy) : 3 (rrY_) : 1 (rryy)', unitOrNote: 'Shows independent inheritance' }
    ],
    diagramCues: [
      {
        title: 'Monohybrid Punnett Square & Human XX/XY Flowchart',
        labelsToMark: ['Gametes T, t', 'F₂ TT, Tt, Tt, tt', 'Father XY gametes (X, Y)', 'Mother XX gametes (X, X)', '50% Girl (XX) / 50% Boy (XY)'],
        diagramType: 'punnett'
      }
    ],
    recap30Sec: [
      'Evolution topics are excluded; master Mendel’s crosses, gene-enzyme link, and sex determination.',
      'Monohybrid F₂: 3:1 phenotypic, 1:2:1 genotypic.',
      'Dihybrid F₂: 9:3:3:1 proves independent assortment of traits.',
      'DNA gene → enzyme → hormone → expressed trait.',
      'Human sex is decided 50:50 by the sperm’s X or Y chromosome.'
    ],
    audioTranscript:
      'Chapter 8: Heredity. Under the rationalised 2026–27 syllabus, focus tightly on Mendel’s inheritance laws, how genes control traits, and sex determination—evolution is excluded. Gregor Mendel crossed pure tall and dwarf pea plants and got all tall plants in the F1 generation, proving tallness is dominant. Self-pollinating F1 produced a three-to-one phenotypic ratio and a one-to-two-to-one genotypic ratio in F2. In his dihybrid cross between round-yellow and wrinkled-green seeds, F2 yielded a nine-to-three-to-three-to-one ratio, showing new combinations like round-green and wrinkled-yellow—proving traits inherit independently. Remember how genes work: a section of DNA codes for an enzyme protein; an efficient enzyme makes more growth hormone, producing a tall plant. Finally, in some reptiles, egg incubation temperature decides sex, while in humans, mothers always pass an X chromosome and fathers pass either X or Y, giving a fifty-fifty chance of a girl or boy.',
    mcqs: [
      {
        id: 'c8-q1',
        type: 'Activity / Concept',
        question: 'In Mendel’s monohybrid cross between pure tall (TT) and pure dwarf (tt) pea plants, what percentage of F₂ plants are heterozygous tall (Tt)?',
        options: ['25%', '50%', '75%', '100%'],
        correctIndex: 1,
        explanation: 'F₂ genotypes are 1 TT (25%) : 2 Tt (50%) : 1 tt (25%).'
      },
      {
        id: 'c8-q2',
        type: 'Reaction / Law',
        question: 'A cross between round-yellow (RRYY) and wrinkled-green (rryy) pea seeds produces F₂ offspring in the ratio 9:3:3:1. This proves:',
        options: [
          'Traits are always linked together',
          'Traits are inherited independently of each other',
          'Acquired traits are inherited',
          'Only dominant traits appear in F₂'
        ],
        correctIndex: 1,
        explanation: 'Appearance of recombinant phenotypes (round-green and wrinkled-yellow) demonstrates independent inheritance.'
      },
      {
        id: 'c8-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason:',
        assertion: 'Assertion (A): In human beings, the biological sex of a child is determined by the father.',
        reason: 'Reason (R): A child inheriting an X chromosome from the father develops into a girl, while one inheriting a Y chromosome develops into a boy.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Mothers always donate X; fathers donate either X (XX girl) or Y (XY boy).'
      },
      {
        id: 'c8-q4',
        type: 'Numerical / Visual',
        question: 'If 800 seeds are collected in the F₂ generation of a dihybrid cross (RrYy × RrYy), how many seeds are expected to be wrinkled-yellow?',
        options: ['50', '150', '300', '450'],
        correctIndex: 1,
        explanation: 'Wrinkled-yellow fraction is 3/16 of 800 = 150 seeds.'
      },
      {
        id: 'c8-q5',
        type: 'Competency / Case',
        question: 'If a pure tall pea plant (TT) is crossed with a heterozygous tall plant (Tt), what will be the phenotypic ratio of offspring?',
        options: ['3 Tall : 1 Dwarf', '1 Tall : 1 Dwarf', 'All Tall', '1 TT : 1 tt'],
        correctIndex: 2,
        explanation: 'TT × Tt gives 50% TT and 50% Tt—phenotypically 100% Tall.'
      }
    ]
  },
  {
    id: 9,
    title: 'Our Environment',
    unit: 'Biology',
    unitCode: 'Unit V: Natural Resources',
    ncertRef: 'NCERT Class 10 Science · Chapter 9',
    weightage: '5 Marks',
    bigPicture: [
      'Ecosystems unite biotic living communities with abiotic factors; energy flows UNIDIRECTIONALLY while nutrients cycle.',
      'Lindeman’s 10% Law: Green plants capture ~1% of solar energy; only 10% of energy transfers to the next trophic level, limiting food chains to 3–4 steps.',
      'Biological Magnification concentrates non-biodegradable pesticides like DDT progressively up the food chain, peaking in humans.',
      'Stratospheric Ozone (O₃) shields UV-B radiation; CFCs depleted it until the 1987 Montreal Protocol froze CFC production.'
    ],
    keySections: [
      {
        heading: 'Food Chains, Food Webs & 10% Energy Law',
        bullets: [
          'Trophic Levels: T₁ Producers (autotrophs) → T₂ Primary Consumers (herbivores) → T₃ Secondary Consumers (small carnivores) → T₄ Tertiary Consumers (top carnivores).',
          'Decomposers (bacteria & fungi) break dead organic matter into simple inorganic nutrients, replenishing soil.',
          'Why unidirectional? Energy captured by autotrophs does not revert to the sun, and energy lost as heat at each step cannot be reused by lower levels.',
          'Food Web (interconnected food chains) increases ecosystem stability compared to a fragile linear food chain.'
        ]
      },
      {
        heading: 'Biological Magnification, Ozone & Waste Management',
        bullets: [
          'Biological Magnification: Non-biodegradable chemicals absorbed by crops/plankton accumulate at every trophic level because they are neither metabolised nor excreted—highest concentration is ALWAYS at the top trophic level.',
          'Ozone Formation: UV splits O₂ → O + O; then O + O₂ → O₃ (Ozone). Ozone layer protects against skin cancer, cataracts, and crop damage. CFCs (used in old refrigerators/aerosols) destroy O₃.',
          'Biodegradable vs Non-biodegradable: Enzymes are specific—microbial enzymes break down vegetable peels/paper/cotton, whereas plastics resist enzymatic breakdown and persist for centuries.'
        ]
      }
    ],
    tables: [
      {
        title: 'Energy Flow & Ecological Concepts',
        headers: ['Concept', 'Exact Value / Rule', 'Board Application / Example'],
        rows: [
          ['Solar Capture by Plants', '~1% of incident sunlight', 'Converts solar energy into chemical food energy'],
          ['Inter-Trophic Transfer', '10% Law (90% lost as heat/life processes)', '10,000 J (Plants) → 1,000 J (Deer) → 100 J (Lion)'],
          ['Biological Magnification', 'Increases upward', 'Highest pesticide DDT ppm in human / eagle'],
          ['Ozone Formation', 'O₂ —UV→ O + O ; O + O₂ → O₃', 'Depleted by CFCs; Montreal Protocol (1987) froze CFCs']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'NCERT Case',
        title: 'Enzyme Specificity & Kulhad vs Paper Cups',
        observation: 'Same enzyme cannot digest both coal/plastic and cellulose; clay kulhads caused loss of fertile top soil, shifting trains to disposable paper cups.',
        boardTakeaway: 'Waste choices must weigh biodegradability AND raw-material ecological cost.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: 1% Sunlight vs 10% Trophic Transfer',
        content: 'Do NOT apply the 10% rule from the Sun to Plants! Plants capture only ~1% of sunlight falling on leaves; the 10% rule applies ONLY between trophic levels (T₁ → T₂ → T₃).'
      },
      {
        title: 'Board Trap: Aquarium Needs No Frequent Cleaning vs Pond',
        content: 'An aquarium is an artificial ecosystem lacking natural decomposers and self-cleaning cycles, unlike a natural pond or forest—so an aquarium must be cleaned regularly.'
      }
    ],
    equationsAndFormulas: [
      { label: 'Trophic Energy Transfer', expression: 'E(next level) = 0.10 × E(previous level)', unitOrNote: 'Limits chains to 3–4 levels' },
      { label: 'Ozone Synthesis in Stratosphere', expression: 'O₂ —UV→ O + O  ;  O + O₂ → O₃', unitOrNote: 'Shields harmful UV radiation' }
    ],
    diagramCues: [
      {
        title: 'Trophic Energy Pyramid (10% Flow) & Food Web',
        labelsToMark: ['T₁ Producers (10,000 J)', 'T₂ Herbivores (1,000 J)', 'T₃ Secondary Carnivores (100 J)', 'T₄ Top Carnivores (10 J)', 'Decomposers'],
        diagramType: 'trophic-pyramid'
      }
    ],
    recap30Sec: [
      'Plants trap ~1% sunlight; each trophic step passes only 10% energy (unidirectional).',
      'Food chains rarely exceed 4 trophic levels due to tiny remaining energy.',
      'Top carnivores/humans suffer maximum biological magnification of pesticides.',
      'UV creates O₃ (O + O₂ → O₃); CFCs deplete ozone; 1987 Montreal Protocol froze CFCs.',
      'Microbial enzymes are specific—plastics stay non-biodegradable.'
    ],
    audioTranscript:
      'Chapter 9: Our Environment. Every ecosystem links living biotic organisms with non-living abiotic factors. Remember the crucial two-step energy rule: green plants capture just about one percent of sunlight falling on their leaves, and from there onward, Lindeman’s ten-percent law governs transfer between trophic levels, with ninety percent lost as heat and metabolism. Because energy drops tenfold at every step and flows strictly in one direction, food chains rarely exceed three or four trophic levels. Meanwhile, non-biodegradable pesticides like DDT enter crops and water, cannot be broken down or excreted, and concentrate progressively upward through biological magnification—hitting humans and top predators hardest. High in the stratosphere, ultraviolet radiation splits oxygen molecules so free oxygen atoms combine with O2 to form protective ozone, O3. Chlorofluorocarbons destroyed this shield until the 1987 Montreal Protocol froze CFC production. Finally, remember why plastics are non-biodegradable: microbial enzymes are substrate-specific and cannot break synthetic polymer bonds.',
    mcqs: [
      {
        id: 'c9-q1',
        type: 'Activity / Concept',
        question: 'Why does a natural pond NOT require regular manual cleaning unlike a home aquarium?',
        options: [
          'Ponds have no fishes',
          'Ponds contain natural decomposers that recycle wastes into nutrients',
          'Sunlight destroys all waste in ponds',
          'Ponds contain chlorine naturally'
        ],
        correctIndex: 1,
        explanation: 'Ponds are self-sustaining ecosystems equipped with decomposer bacteria and fungi.'
      },
      {
        id: 'c9-q2',
        type: 'Reaction / Law',
        question: 'Which statement accurately describes ozone (O₃) in the upper atmosphere?',
        options: [
          'It causes acid rain at ground level',
          'It forms when UV splits O₂ and O combines with O₂, shielding Earth from UV rays',
          'It is produced by burning fossil fuels',
          'It increases biological magnification'
        ],
        correctIndex: 1,
        explanation: 'Stratospheric UV splits O₂ → O + O; O + O₂ → O₃ shields Earth from damaging UV-B.'
      },
      {
        id: 'c9-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Flow of energy in an ecosystem is always unidirectional.',
        reason: 'Reason (R): Energy captured by autotrophs does not revert back to solar input, and heat lost at each trophic level cannot be reused.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Energy degrades into heat at each step and flows strictly T₁ → T₂ → T₃ → T₄.'
      },
      {
        id: 'c9-q4',
        type: 'Numerical / Visual',
        question: 'In the food chain Grass → Grasshopper → Frog → Snake → Hawk, if 20,000 J of solar energy falls on Grass (1% captured), how much energy reaches the Snake?',
        options: ['200 J', '20 J', '2 J', '0.2 J'],
        correctIndex: 3,
        explanation: 'Grass captures 1% of 20,000 J = 200 J → Grasshopper 20 J → Frog 2 J → Snake 0.2 J.'
      },
      {
        id: 'c9-q5',
        type: 'Competency / Case',
        question: 'In a lake contaminated with trace DDT, water shows 0.002 ppm DDT. Which organism will show the highest DDT concentration?',
        options: ['Phytoplankton', 'Zooplankton', 'Small fish', 'Fish-eating osprey (bird)'],
        correctIndex: 3,
        explanation: 'Biological magnification causes non-biodegradable toxin concentration to peak at the highest trophic level.'
      }
    ]
  }
];
