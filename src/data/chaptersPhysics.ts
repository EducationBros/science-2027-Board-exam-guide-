import { ChapterData } from '../types/curriculum';

export const PHYSICS_CHAPTERS: ChapterData[] = [
  {
    id: 10,
    title: 'Light – Reflection and Refraction',
    unit: 'Physics',
    unitCode: 'Unit III: Natural Phenomena',
    ncertRef: 'NCERT Class 10 Science · Chapter 9 (Unit III: Optics)',
    weightage: '8–9 Marks',
    bigPicture: [
      'Spherical mirrors follow laws of reflection; concave mirrors converge light (used in headlights, dentist mirrors, solar furnaces) while convex mirrors diverge light (rear-view mirrors).',
      'Refraction bends light due to speed change across media; Snell’s Law gives refractive index n₂₁ = sin i / sin r = v₁ / v₂.',
      'New Cartesian Sign Convention is non-negotiable for numericals: object distance u is ALWAYS negative; f is negative for concave mirror/lens and positive for convex mirror/lens.',
      'Power of a lens P = 1/f (in metres) has SI unit Dioptre (D); convex lens has +ve power, concave lens has −ve power.'
    ],
    keySections: [
      {
        heading: 'Mirrors: Ray Diagrams, Uses & Sign Conventions',
        bullets: [
          'Concave Mirror (f < 0): Forms real & inverted images for all positions beyond F (magnified between C & F, same size at C, diminished beyond C). When object is between P & F → virtual, erect, magnified image (shaving/makeup/dentist mirror).',
          'Convex Mirror (f > 0): ALWAYS forms virtual, erect, and diminished image between P and F, offering a wider field of view for vehicle rear-view mirrors.',
          'Mirror Magnification m = h′/h = −v/u. Negative m = real & inverted; Positive m = virtual & erect. |m| > 1 = enlarged.'
        ]
      },
      {
        heading: 'Refraction, Lenses & Power',
        bullets: [
          'Rarer → Denser: Light slows down and bends TOWARD normal (∠i > ∠r). Denser → Rarer: Speeds up and bends AWAY from normal.',
          'Rectangular Glass Slab: Emergent ray is parallel to incident ray (∠i = ∠e) but laterally displaced.',
          'Convex Lens (converging, f > 0): Real & inverted except when object lies between O and F₁ (magnifying glass → virtual, erect, enlarged).',
          'Concave Lens (diverging, f < 0): ALWAYS forms virtual, erect, and diminished image on the same side as the object.'
        ]
      }
    ],
    tables: [
      {
        title: 'Mirror vs Lens Formulas & Sign Conventions (New Cartesian)',
        headers: ['Parameter', 'Spherical Mirrors', 'Spherical Lenses'],
        rows: [
          ['Main Formula', '1/f = 1/v + 1/u', '1/f = 1/v − 1/u'],
          ['Magnification (m)', 'm = h′/h = −v/u', 'm = h′/h = +v/u'],
          ['Object distance (u)', 'Always Negative (u < 0)', 'Always Negative (u < 0)'],
          ['Focal length (f)', 'Concave (−ve) | Convex (+ve)', 'Concave (−ve) | Convex (+ve)'],
          ['Power (P)', 'Not defined for mirrors', 'P = 1/f(m) = 100/f(cm) in Dioptre (D); P_net = P₁ + P₂']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 9.2 & 9.10',
        title: 'Focusing Sunlight with Concave Mirror / Convex Lens',
        observation: 'Sharp bright spot of sunlight forms on paper at focal length f, burning a hole in paper due to concentrated heat.',
        boardTakeaway: 'Parallel rays from infinity converge at Principal Focus F; distance from pole/optical centre gives approximate f.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Mirror vs Lens Sign in 1/f and m',
        content: 'Mirror formula has PLUS (1/v + 1/u) and m has MINUS (−v/u). Lens formula has MINUS (1/v − 1/u) and m has PLUS (+v/u). Mixing these two signs is the #1 numerical error in Boards!'
      },
      {
        title: 'Board Trap: Dioptre Conversion',
        content: 'NEVER plug f in centimetres directly into P = 1/f! Convert cm to metres first (e.g., f = +25 cm = +0.25 m → P = +4 D).'
      }
    ],
    equationsAndFormulas: [
      { label: 'Mirror Formula & Radius', expression: '1/f = 1/v + 1/u  ;  R = 2f', unitOrNote: 'u < 0 always' },
      { label: 'Lens Formula', expression: '1/f = 1/v − 1/u', unitOrNote: 'm = v/u' },
      { label: 'Snell’s Law & Refractive Index', expression: 'n = c / v = sin i / sin r', unitOrNote: 'c = 3 × 10⁸ m/s; n has no unit' },
      { label: 'Power of Lens', expression: 'P = 1 / f(m) = 100 / f(cm)', unitOrNote: 'SI Unit: Dioptre (D = m⁻¹)' }
    ],
    diagramCues: [
      {
        title: 'Concave Mirror (Between P & F) & Convex Lens Ray Diagrams',
        labelsToMark: ['Pole (P) / Optical Centre (O)', 'Focus (F) & Centre (C / 2F)', 'Arrows on incident & reflected/refracted rays', 'Virtual dotted extensions behind mirror'],
        diagramType: 'concave-ray'
      }
    ],
    recap30Sec: [
      'Concave mirror (P to F) & Convex lens (O to F₁) give virtual, erect, magnified images.',
      'Convex mirror & Concave lens ALWAYS give virtual, erect, diminished images.',
      'Mirror: 1/f = 1/v + 1/u, m = −v/u; Lens: 1/f = 1/v − 1/u, m = +v/u.',
      'Refractive index n = c/v (dimensionless); diamond has highest n = 2.42.',
      'Power P = 1/f(in m) in Dioptres; P_total = P₁ + P₂.'
    ],
    audioTranscript:
      'Chapter 10: Light — Reflection and Refraction. Begin with the two image rules that solve half of Board optics MCQs instantly: a convex mirror and a concave lens ALWAYS produce a virtual, erect, and diminished image regardless of object position. Conversely, a concave mirror and a convex lens form real, inverted images almost everywhere—except when the object sits inside the focal length, where both yield an enlarged, virtual, erect image used by dentists or as a magnifying glass. Never mix up the two formulas: for mirrors, one by f equals one by v plus one by u, with magnification minus v by u. For lenses, one by f equals one by v minus one by u, with magnification plus v by u. Under New Cartesian sign convention, object distance u is always negative, and focal length f is negative for concave and positive for convex devices. Refractive index n equals speed of light in vacuum c divided by speed in medium v, and has no unit. Finally, lens power P equals one divided by focal length in metres, measured in Dioptres.',
    mcqs: [
      {
        id: 'c10-q1',
        type: 'Activity / Concept',
        question: 'A student obtains a sharp image of a distant tree on a screen using a concave mirror at a distance of 18 cm from the mirror. Its radius of curvature is:',
        options: ['9 cm', '18 cm', '36 cm', '27 cm'],
        correctIndex: 2,
        explanation: 'Distant object forms image at Focus (f = 18 cm); Radius R = 2f = 36 cm.'
      },
      {
        id: 'c10-q2',
        type: 'Reaction / Law',
        question: 'Regardless of how far you stand from a mirror, your image appears erect and smaller. The mirror is likely:',
        options: ['Plane only', 'Concave only', 'Convex only', 'Either plane or concave'],
        correctIndex: 2,
        explanation: 'Convex mirrors always form virtual, erect, and diminished images across all object distances.'
      },
      {
        id: 'c10-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason:',
        assertion: 'Assertion (A): Refractive index of diamond is 2.42, meaning light travels slower in diamond than in air.',
        reason: 'Reason (R): Absolute refractive index is the ratio of speed of light in vacuum to speed of light in the medium (n = c/v).',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Since n = c/v = 2.42, speed of light in diamond is c/2.42, less than half its speed in vacuum.'
      },
      {
        id: 'c10-q4',
        type: 'Numerical / Visual',
        question: 'An object is placed at 30 cm in front of a convex lens of focal length +20 cm. Where is the image formed and what is its magnification?',
        options: [
          'v = +60 cm, m = −2',
          'v = −60 cm, m = +2',
          'v = +12 cm, m = −0.4',
          'v = +60 cm, m = +2'
        ],
        correctIndex: 0,
        explanation: '1/v = 1/20 + 1/(−30) = 1/60 → v = +60 cm; m = v/u = 60/(−30) = −2 (real, inverted, enlarged).'
      },
      {
        id: 'c10-q5',
        type: 'Competency / Case',
        question: 'Two thin lenses of powers +3.5 D and −1.5 D are placed in contact. What is the focal length of the combination?',
        options: ['+0.5 m', '−0.5 m', '+2.0 m', '+0.2 m'],
        correctIndex: 0,
        explanation: 'P_net = +3.5 + (−1.5) = +2.0 D; f = 1/P = 1/2.0 = +0.5 m.'
      }
    ]
  },
  {
    id: 11,
    title: 'The Human Eye and the Colourful World',
    unit: 'Physics',
    unitCode: 'Unit III: Natural Phenomena',
    ncertRef: 'NCERT Class 10 Science · Chapter 10 (Rationalised: Sun colour at sunrise/sunset explanation trimmed, focus on scattering)',
    weightage: '4–5 Marks',
    bigPicture: [
      'The human eye adjusts focal length via ciliary muscles (Power of Accommodation) between Near Point (25 cm) and Far Point (Infinity).',
      'Three core defects: Myopia (concave lens), Hypermetropia (convex lens), and Presbyopia (bifocal lens).',
      'Glass prism disperses white light into VIBGYOR because violet bends most (slowest in glass) and red bends least.',
      'Atmospheric refraction explains twinkling stars and 4-minute early/delayed sunrise/sunset; Tyndall scattering explains blue sky & red danger signals.'
    ],
    keySections: [
      {
        heading: 'Human Eye Anatomy & Vision Defects',
        bullets: [
          'Cornea (max refraction), Iris (controls pupil size), Pupil (regulates light entry), Crystalline Lens (fine adjustment via ciliary muscles), Retina (light-sensitive rods & cones → Optic nerve → Brain).',
          'Myopia (Near-sightedness): Sees near clearly, far blurry; image forms IN FRONT of retina (excessive curvature or elongated eyeball). Corrected by Concave (diverging) lens of f = −(far point).',
          'Hypermetropia (Far-sightedness): Sees far clearly, near blurry; image forms BEHIND retina (too long focal length or shortened eyeball). Corrected by Convex (converging) lens.',
          'Presbyopia: Old-age weakening of ciliary muscles & loss of lens flexibility; corrected by Bifocal lens (upper concave for distance, lower convex for reading).'
        ]
      },
      {
        heading: 'Prism Dispersion, Atmospheric Refraction & Scattering',
        bullets: [
          'Prism angle of deviation (∠D) lies between incident ray and emergent ray. Newton’s Recombination: second inverted prism merges VIBGYOR back into white light.',
          'Rainbow: Requires water droplets acting as tiny prisms — Refraction + Dispersion → Internal Reflection → Refraction. Always forms opposite the Sun.',
          'Atmospheric Refraction: Stars twinkle due to fluctuating refractive index of air layers (planets don’t twinkle—extended source averages out fluctuations). Advance sunrise (+2 min) & delayed sunset (+2 min) add ~4 minutes to daylight.',
          'Scattering (Tyndall Effect): Fine air molecules scatter shorter blue wavelengths strongly → Sky appears blue (astronauts see black sky—no atmosphere). Red light has longest wavelength, scattered least by fog/smoke → Danger signals are red.'
        ]
      }
    ],
    tables: [
      {
        title: 'Eye Defects Comparison & Correction Formula',
        headers: ['Defect', 'Image Position', 'Causes', 'Corrective Lens'],
        rows: [
          ['Myopia (Near-sighted)', 'In front of retina', 'Excessive lens curvature OR elongated eyeball', 'Concave lens (−ve power)'],
          ['Hypermetropia (Far-sighted)', 'Behind retina', 'Too large focal length OR shortened eyeball', 'Convex lens (+ve power)'],
          ['Presbyopia', 'Behind/off retina', 'Weakening ciliary muscles & rigid lens with age', 'Bifocal lens (Concave top / Convex bottom)']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 10.1 & 10.2',
        title: 'Prism Dispersion & Newton’s Inverted Prism',
        observation: 'First prism splits white beam into 7 colours (Red top, Violet bottom); second identical inverted prism recombines them into a white beam.',
        boardTakeaway: 'White light is a mixture of 7 wavelengths; prism merely separates them, it does not create colour.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Rainbow Is NOT Total Internal Reflection Only',
        content: 'When describing rainbow formation in CBSE Boards, always state all three steps in sequence: (1) Refraction & Dispersion at entry, (2) Internal Reflection at back of droplet, (3) Refraction on exit.'
      },
      {
        title: 'Board Trap: Why Planets Don’t Twinkle',
        content: 'Planets are much closer and appear as extended discs (collection of many point sources); random brightness variations average out to zero!'
      }
    ],
    equationsAndFormulas: [
      { label: 'Normal Human Vision Range', expression: 'Near Point (D) = 25 cm  |  Far Point = ∞', unitOrNote: 'Least distance of distinct vision' },
      { label: 'Myopia Correction Power', expression: 'f = −(Person’s Far Point)  ;  P = 1 / f(m)', unitOrNote: 'Concave lens (−ve D)' },
      { label: 'Hypermetropia Correction', expression: 'u = −25 cm, v = −(Person’s Near Point)', unitOrNote: 'Use 1/f = 1/v − 1/u → +ve D' }
    ],
    diagramCues: [
      {
        title: 'Glass Prism Deviation & Myopia/Hypermetropia Ray Diagrams',
        labelsToMark: ['Angle of Prism (A)', 'Angle of Deviation (D)', 'Incident / Refracted / Emergent rays', 'Retina focus vs corrected focus'],
        diagramType: 'prism-refraction'
      }
    ],
    recap30Sec: [
      'Iris controls pupil; Ciliary muscles change eye-lens focal length (25 cm to ∞).',
      'Myopia = image in front → Concave lens; Hypermetropia = image behind → Convex lens.',
      'Prism splits white light into VIBGYOR (Violet deviates most, Red least).',
      'Atmospheric refraction causes star twinkling and 4-minute extra daylight.',
      'Fine particles scatter short blue waves (blue sky); red scatters least (danger signals).'
    ],
    audioTranscript:
      'Chapter 11: The Human Eye and the Colourful World. The eye focuses light onto the retina using the cornea and crystalline lens, while ciliary muscles adjust focal length across the normal range from twenty-five centimetres to infinity. For vision defects: in myopia, distant images form in front of the retina due to excessive curvature or an elongated eyeball, corrected with a negative-power concave lens. In hypermetropia, nearby objects focus behind the retina due to a shortened eyeball or long focal length, corrected with a positive-power convex lens. Age-related presbyopia uses bifocal lenses. Next, a triangular glass prism disperses white light into VIBGYOR—violet bends the most and red the least—and a second inverted prism recombines them back into white light. Rainbows form opposite the sun via refraction and dispersion, internal reflection inside water droplets, and refraction on exit. Finally, atmospheric refraction causes stars to twinkle and advances sunrise by two minutes and delays sunset by two minutes, while Rayleigh scattering of short blue wavelengths paints our sky blue and leaves red light unscattered for danger signals.',
    mcqs: [
      {
        id: 'c11-q1',
        type: 'Activity / Concept',
        question: 'When white light passes through an equilateral glass prism, the colour that bends through the smallest angle of deviation is:',
        options: ['Violet', 'Blue', 'Green', 'Red'],
        correctIndex: 3,
        explanation: 'Red has the longest wavelength and travels fastest in glass, undergoing minimum deviation.'
      },
      {
        id: 'c11-q2',
        type: 'Reaction / Law',
        question: 'Which pair of phenomena is responsible for the appearance of the Sun about 2 minutes before actual sunrise?',
        options: [
          'Dispersion and Scattering',
          'Atmospheric Refraction',
          'Total Internal Reflection',
          'Tyndall Effect'
        ],
        correctIndex: 1,
        explanation: 'Atmospheric refraction bends light from the Sun below the horizon downward into the observer’s eye.'
      },
      {
        id: 'c11-q3',
        type: 'Assertion-Reason',
        question: 'Choose the correct option for the Assertion and Reason:',
        assertion: 'Assertion (A): The sky appears dark to astronauts flying at very high altitudes.',
        reason: 'Reason (R): There is no dense atmosphere at very high altitudes to scatter sunlight.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Without atmospheric molecules, sunlight is not scattered into the line of sight, leaving space black.'
      },
      {
        id: 'c11-q4',
        type: 'Numerical / Visual',
        question: 'A myopic person cannot see distinctly beyond 2 m. What type and power of corrective lens should be prescribed?',
        options: ['Convex, +0.5 D', 'Concave, −0.5 D', 'Concave, −2.0 D', 'Convex, +2.0 D'],
        correctIndex: 1,
        explanation: 'f = −2 m; Power P = 1/f = 1/(−2) = −0.5 D (concave lens).'
      },
      {
        id: 'c11-q5',
        type: 'Competency / Case',
        question: 'A person’s spectacle prescription reads: Upper part −1.5 D, Lower part +2.5 D. Which eye condition does this person have?',
        options: ['Myopia only', 'Hypermetropia only', 'Presbyopia', 'Astigmatism'],
        correctIndex: 2,
        explanation: 'Bifocal lenses (concave top for distance, convex bottom for reading) correct age-related presbyopia.'
      }
    ]
  },
  {
    id: 12,
    title: 'Electricity',
    unit: 'Physics',
    unitCode: 'Unit IV: Effects of Current',
    ncertRef: 'NCERT Class 10 Science · Chapter 11',
    weightage: '7–8 Marks',
    bigPicture: [
      'Electric current I = Q/t (Ampere) flows opposite to electron flow; Potential difference V = W/Q (Volt) drives charge.',
      'Ohm’s Law: V = IR at constant temperature; Resistance R = ρL/A depends on length, area, material, and temperature (resistivity ρ depends ONLY on material & temperature).',
      'Series circuits carry the SAME current (R_s = R₁ + R₂ + ...); Parallel circuits share the SAME voltage (1/R_p = 1/R₁ + 1/R₂ + ...) and are used in domestic wiring.',
      'Joule’s Law of Heating H = I²Rt powers heaters/toasters/fuses; Commercial unit of energy is 1 kWh = 3.6 × 10⁶ J.'
    ],
    keySections: [
      {
        heading: 'Ohm’s Law, Resistivity & Circuit Combinations',
        bullets: [
          '1 Ampere = 1 Coulomb/sec (1 C = 6.25 × 10¹⁸ electrons). Ammeter is ALWAYS connected in SERIES (low resistance); Voltmeter in PARALLEL (high resistance).',
          'Wire Stretching Trap: If a wire of resistance R is stretched to double its length (L′ = 2L), volume stays constant so Area halves (A′ = A/2) → New Resistance R′ = 4R!',
          'Alloys (Nichrome) have higher resistivity than pure metals and do NOT oxidise readily at high temperatures → used in heating elements. Tungsten (high melting point 3380°C) is used in bulb filaments filled with inert N₂/Ar.',
          'Why Parallel in Homes? Every appliance gets full 220 V, runs independently via its own switch, and total circuit resistance decreases.'
        ]
      },
      {
        heading: 'Heating Effect, Fuse & Electric Power',
        bullets: [
          'Electric Fuse: Safety device placed in SERIES with live wire; low melting point Pb-Sn alloy; melts if current exceeds rated limit via H = I²Rt.',
          'Power formulas: P = VI = I²R = V²/R. Use I²R for series (I constant) and V²/R for parallel (V constant) comparisons!',
          'Commercial Energy: E (kWh) = Power (kW) × Time (hours); 1 kWh ("1 unit") = 1000 W × 3600 s = 3.6 × 10⁶ Joules.'
        ]
      }
    ],
    tables: [
      {
        title: 'All Electricity Formulas & SI Units Vault',
        headers: ['Quantity', 'Formula', 'SI Unit', 'Key Board Note'],
        rows: [
          ['Charge & Current', 'Q = ne  |  I = Q / t', 'Coulomb (C) | Ampere (A)', 'e = 1.6 × 10⁻¹⁹ C'],
          ['Potential Difference', 'V = W / Q', 'Volt (V = J/C)', 'Measured by parallel voltmeter'],
          ['Ohm’s Law & Resistivity', 'V = IR  |  R = ρL / A', 'Ohm (Ω) | Ω·m', 'ρ is independent of length/area'],
          ['Series / Parallel', 'R_s = ΣR_i  |  1/R_p = Σ(1/R_i)', 'Ohm (Ω)', 'R_p is always < smallest resistor'],
          ['Joule Heating & Power', 'H = I²Rt = VIt  |  P = VI = I²R = V²/R', 'Joule (J) | Watt (W)', '1 kWh = 3.6 × 10⁶ J']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 11.1',
        title: 'Verifying Ohm’s Law (V–I Graph)',
        observation: 'Adding cells in series increases V and I proportionately; V/I remains constant giving a straight line through the origin.',
        boardTakeaway: 'Slope of V (y-axis) vs I (x-axis) graph gives Resistance R; if I is on y-axis and V on x-axis, Resistance = 1 / slope!'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: V–I vs I–V Graph Slope',
        content: 'Check which axis has V and which has I! If V is on vertical axis, steeper slope = higher R. If I is on vertical axis, steeper slope = LOWER R.'
      },
      {
        title: 'Board Trap: Stretching a Wire',
        content: 'When a wire is stretched to n times its length without adding material, R increases by n² times (R′ = n²R), while resistivity ρ stays UNCHANGED!'
      }
    ],
    equationsAndFormulas: [
      { label: 'Ohm’s Law & Resistance', expression: 'V = IR  ;  R = ρ(L / A)', unitOrNote: 'R ∝ L² if stretched at fixed volume' },
      { label: 'Two Equal Resistors in Parallel', expression: 'R_p = R / 2  (or R / n for n equal resistors)', unitOrNote: 'Fast check in MCQs' },
      { label: 'Joule Heating & Power', expression: 'H = I²Rt  ;  P = VI = I²R = V²/R', unitOrNote: '1 kWh = 3.6 × 10⁶ J' }
    ],
    diagramCues: [
      {
        title: 'Ohm’s Law Circuit & Parallel/Series Resistor Schematics',
        labelsToMark: ['Nichrome wire XY', 'Ammeter (+ / −) in series', 'Voltmeter (+ / −) in parallel across XY', 'Key & Rheostat / Variable cells'],
        diagramType: 'circuit-ohms'
      }
    ],
    recap30Sec: [
      'I = Q/t (A); V = W/Q (V); Ammeter = series; Voltmeter = parallel.',
      'R = ρL/A; stretching length n× makes R′ = n²R, while ρ stays constant.',
      'Series = same I; Parallel = same V (used in household wiring).',
      'H = I²Rt; Fuse goes in series on live wire with low melting point.',
      '1 kWh = 3.6 × 10⁶ J; use P = V²/R to compare bulbs in parallel.'
    ],
    audioTranscript:
      'Chapter 12: Electricity. Every Board numerical begins with four core relations: charge Q equals n times e, current I equals Q over t in Amperes, potential difference V equals work done W over Q in Volts, and Ohm’s law V equals I times R at constant temperature. Remember circuit placement: an ammeter has low resistance and sits in series, while a voltmeter has high resistance and sits in parallel. Resistance R equals resistivity rho times length divided by cross-sectional area. Watch out for the classic wire-stretching trap: if a wire is stretched to double its length at constant volume, its area halves, so resistance becomes four times larger, while resistivity depends solely on material and temperature and never changes. In series, current is identical and resistances add directly; in parallel, voltage is identical, reciprocal resistances add, and domestic circuits always wire appliances in parallel so each gets 220 volts independently. Finally, Joule’s law gives heat H equals I-squared R t, and commercial energy 1 kilowatt-hour equals 3.6 times 10 to the power 6 Joules.',
    mcqs: [
      {
        id: 'c12-q1',
        type: 'Activity / Concept',
        question: 'In the Ohm’s law circuit diagram, how should an ammeter and a voltmeter be connected relative to the nichrome resistor?',
        options: [
          'Both in parallel',
          'Both in series',
          'Ammeter in series and Voltmeter in parallel',
          'Ammeter in parallel and Voltmeter in series'
        ],
        correctIndex: 2,
        explanation: 'Low-resistance ammeter measures current in series; high-resistance voltmeter measures PD across the resistor in parallel.'
      },
      {
        id: 'c12-q2',
        type: 'Reaction / Law',
        question: 'An electric fuse is always connected in:',
        options: [
          'Parallel with the neutral wire',
          'Series with the live wire',
          'Parallel with the earth wire',
          'Series with the earth wire'
        ],
        correctIndex: 1,
        explanation: 'Connecting the fuse in series with the live wire breaks the high-voltage supply immediately during overload or short-circuit.'
      },
      {
        id: 'c12-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Alloys like nichrome are preferred over pure metals in electric toasters and irons.',
        reason: 'Reason (R): Alloys have higher resistivity than constituent metals and do not oxidise (burn) readily at high temperatures.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'High resistivity produces large heat H = I²Rt while oxidation resistance prevents element burnout.'
      },
      {
        id: 'c12-q4',
        type: 'Numerical / Visual',
        question: 'A 10 Ω cylindrical wire is stretched uniformly so its length becomes 3 times its original length. What is its new resistance?',
        options: ['30 Ω', '90 Ω', '10/3 Ω', '10/9 Ω'],
        correctIndex: 1,
        explanation: 'L′ = 3L and A′ = A/3 at constant volume → R′ = 3² × R = 9 × 10 Ω = 90 Ω.'
      },
      {
        id: 'c12-q5',
        type: 'Competency / Case',
        question: 'Two bulbs rated (100 W, 220 V) and (60 W, 220 V) are connected in PARALLEL across a 220 V supply. Which bulb glows brighter and why?',
        options: [
          '60 W bulb, because it has higher resistance',
          '100 W bulb, because it has lower resistance and draws more current at fixed 220 V',
          'Both glow equally',
          '60 W bulb, because P = I²R'
        ],
        correctIndex: 1,
        explanation: 'In parallel, V is constant (220 V), so P = V²/R: the 100 W bulb has lower R and dissipates more power.'
      }
    ]
  },
  {
    id: 13,
    title: 'Magnetic Effects of Electric Current',
    unit: 'Physics',
    unitCode: 'Unit IV: Effects of Current',
    ncertRef: 'NCERT Class 10 Science · Chapter 12 (Rationalised: Motor, EMI & Generator Excluded)',
    weightage: '5–6 Marks',
    bigPicture: [
      'Strictly per 2026–27 Rationalised Syllabus: Covers magnetic field lines, Oersted’s effect, Right-Hand Thumb Rule, Solenoid, Fleming’s Left-Hand Rule, and Domestic Circuits (Electric Motor, Electromagnetic Induction & Generator are DELETED).',
      'Magnetic field lines exit North and enter South outside a magnet (South → North inside), forming closed curves that NEVER intersect.',
      'Current-carrying Solenoid acts like a bar magnet with a UNIFORM magnetic field inside; soft iron core makes an Electromagnet.',
      'Fleming’s Left-Hand Rule predicts force direction on a current-carrying conductor in a magnetic field (Force ⊥ B ⊥ I).'
    ],
    keySections: [
      {
        heading: 'Field Lines, Straight Conductor, Loop & Solenoid',
        bullets: [
          'Why field lines NEVER cross: At the point of intersection, a compass needle would point in two different directions simultaneously—which is impossible!',
          'Right-Hand Thumb Rule: Thumb along current (I) → curled fingers show concentric magnetic field direction (B). Field strength B ∝ I and B ∝ 1/r.',
          'Circular Loop: Strength B ∝ n (number of turns), B ∝ I. Clock-face rule: clockwise current = South pole, anticlockwise = North pole.',
          'Solenoid: Inside field lines are parallel, straight, and uniform. Strength increases with (1) current I, (2) turns per unit length n, (3) soft iron core (temporary strong electromagnet vs steel permanent magnet).'
        ]
      },
      {
        heading: 'Force on Conductor & Domestic Electric Circuits',
        bullets: [
          'Fleming’s Left-Hand Rule: Stretch Thumb, Forefinger, Middle finger mutually perpendicular → Forefinger = Field (B), Middle = Current (I), Thumb = Force/Motion (F). Max force when I ⊥ B; zero force when I ∥ B. (For electron beam, reverse current direction!).',
          'Domestic AC (India): Frequency = 50 Hz, Potential difference = 220 V between Live (red/brown) and Neutral (black/blue) wires. Earth wire (green) connects metallic appliance body to earth plate, giving low-resistance escape path so user avoids shock.',
          'Circuit Ratings: 15 A circuit for heavy geysers/ACs; 5 A circuit for bulbs/fans. Short circuit = Live & Neutral touch directly (R → 0, huge I); Overloading = too many appliances on one socket or voltage hike.'
        ]
      }
    ],
    tables: [
      {
        title: 'Rules, Wire Colour Codes & Safety Devices',
        headers: ['Rule / Wire', 'Assignment / Colour', 'Key Board Principle'],
        rows: [
          ['Right-Hand Thumb Rule', 'Thumb = Current | Fingers = Field', 'Finds B around straight wire or polarity of loop'],
          ['Fleming’s Left-Hand Rule', 'Father(Thumb)=Force, Mother(Fore)=Field, Child(Mid)=Current', 'Finds direction of force on current/proton in B-field'],
          ['Live Wire', 'Red (or Brown) insulation · 220 V', 'Carries high potential; Fuse & Switch go on LIVE wire'],
          ['Neutral Wire', 'Black (or Light Blue) · 0 V', 'Completes return circuit path'],
          ['Earth Wire', 'Green insulation · Safety path', 'Low-resistance path preventing shock from metallic casings']
        ]
      }
    ],
    ncertActivities: [
      {
        activityId: 'Activity 12.7',
        title: 'Kicking Wire Experiment (Force on Conductor)',
        observation: 'Aluminium rod suspended between horseshoe magnet poles jumps sideways when current passes; reverses jump if current or magnet poles are reversed.',
        boardTakeaway: 'Demonstrates force predicted by Fleming’s Left-Hand Rule; force is largest when current is perpendicular to magnetic field.'
      }
    ],
    boardTraps: [
      {
        title: 'Board Trap: Electron Beam Direction in Fleming’s Rule',
        content: 'Conventional current direction is OPPOSITE to electron motion! If an electron moves East, take middle finger (I) pointing WEST before applying Fleming’s Left-Hand Rule.'
      },
      {
        title: 'Board Trap: Excluded Topics (2026–27)',
        content: 'Electric Motor, Fleming’s Right-Hand Rule, Electromagnetic Induction, and AC/DC Generators are DELETED in 2026–27. Do not confuse Left-Hand Rule (Force on current) with deleted generator rules!'
      }
    ],
    equationsAndFormulas: [
      { label: 'India Domestic Supply Specs', expression: 'V = 220 V  |  Frequency = 50 Hz (reverses 100 times/sec)', unitOrNote: 'AC vs DC: AC reverses polarity' },
      { label: 'Solenoid Polarity Check', expression: 'Anticlockwise end = North  |  Clockwise end = South', unitOrNote: 'Uniform B inside solenoid' }
    ],
    diagramCues: [
      {
        title: 'Current-Carrying Solenoid Field & Domestic Wiring Schematic',
        labelsToMark: ['Parallel uniform field lines inside solenoid', 'North & South poles', 'Live, Neutral, Earth wires', 'Main Fuse & Electricity Meter', 'Parallel appliance sockets'],
        diagramType: 'solenoid-field'
      }
    ],
    recap30Sec: [
      'Motor & Generator are deleted; focus on Field lines, Solenoid, Fleming’s Left-Hand Rule, and Domestic Circuits.',
      'Field lines never cross; crowded lines = stronger field; inside solenoid = uniform parallel lines.',
      'Right-Hand Thumb Rule gives B; Fleming’s Left-Hand Rule gives Force (flip direction for electrons!).',
      'India AC = 220 V, 50 Hz; Fuse & switches sit on Live (red) wire.',
      'Earthing prevents shock on metallic appliances by providing a low-resistance path.'
    ],
    audioTranscript:
      'Chapter 13: Magnetic Effects of Electric Current. Under the 2026–27 rationalised syllabus, Electric Motor, Electromagnetic Induction, and Generators are deleted, so focus deeply on magnetic fields, solenoids, Fleming’s Left-Hand Rule, and domestic circuits. Magnetic field lines emerge from the North pole and enter South outside a magnet, forming closed continuous loops that never intersect—because intersecting lines would mean two compass directions at one point. Use the Right-Hand Thumb Rule to trace circular field lines around a straight wire. Inside a current-carrying solenoid, field lines are straight, parallel, and uniform; inserting a soft iron core creates a strong temporary electromagnet. To find the force on a current-carrying wire or moving charge, apply Fleming’s Left-Hand Rule: Forefinger along Field, Middle finger along conventional Current, and Thumb gives Force. Remember the Board trap: for a moving electron, point your middle finger opposite to the electron’s velocity. Finally, Indian domestic AC runs at 220 Volts and 50 Hertz; the live wire is red, neutral is black, and the green earth wire protects metallic appliances against shock, while the fuse in series on the live wire guards against short-circuits and overloading.',
    mcqs: [
      {
        id: 'c13-q1',
        type: 'Activity / Concept',
        question: 'Inside a long straight current-carrying solenoid, the magnetic field lines are:',
        options: [
          'Circular and strongest at the axis',
          'Parallel straight lines, indicating a uniform magnetic field at all inside points',
          'Zero at the centre',
          'Directed from North to South inside the solenoid'
        ],
        correctIndex: 1,
        explanation: 'Parallel equidistant field lines inside a solenoid signify a uniform magnetic field.'
      },
      {
        id: 'c13-q2',
        type: 'Reaction / Law',
        question: 'The most important safety method used for protecting home users from electric shock on metallic-body appliances (like electric irons) is:',
        options: ['Using a voltmeter', 'Connecting an earth wire (earthing)', 'Connecting bulbs in series', 'Using DC instead of AC'],
        correctIndex: 1,
        explanation: 'The green earth wire provides a low-resistance path to ground if live insulation leaks onto the metal casing.'
      },
      {
        id: 'c13-q3',
        type: 'Assertion-Reason',
        question: 'Evaluate the Assertion and Reason:',
        assertion: 'Assertion (A): Two magnetic field lines never intersect each other.',
        reason: 'Reason (R): At the point of intersection, a magnetic compass needle would have to point in two directions simultaneously, which is impossible.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Magnetic field has a unique tangent direction at every point in space.'
      },
      {
        id: 'c13-q4',
        type: 'Numerical / Visual',
        question: 'An alpha particle (positively charged) projected toward West is deflected toward North by a magnetic field. What is the direction of the magnetic field?',
        options: ['Downward', 'Upward', 'Toward South', 'Toward East'],
        correctIndex: 1,
        explanation: 'Alpha (+ve) moves West → I = West, Force (Thumb) = North → by Fleming’s Left-Hand Rule, Forefinger (B) points Upward.'
      },
      {
        id: 'c13-q5',
        type: 'Competency / Case',
        question: 'During a classroom check, a student notices sparks when bare live and neutral wires accidentally touch. What happens to circuit resistance and current?',
        options: [
          'Resistance increases sharply, current drops to zero',
          'Resistance drops abruptly near zero, current increases enormously (short-circuit)',
          'Voltage rises to 440 V',
          'Earth wire melts first'
        ],
        correctIndex: 1,
        explanation: 'Direct contact between live and neutral wires creates a near-zero resistance path, triggering huge short-circuit current.'
      }
    ]
  }
];
