// PTB 9th Class Curriculum Data — Punjab Board Pakistan
//
// ⚠ NO LONGER THE RUNTIME SOURCE OF TRUTH.
// As of the Supabase migration, the React app reads curriculum data from
// the database via src/hooks/useCurriculum.js. This file is kept ONLY as
// the canonical input for scripts/generate-seeds.mjs (which converts it
// into db/seed_*.sql). To change content shown to users, edit the rows
// in Supabase directly, or edit this file and re-run:
//   node scripts/generate-seeds.mjs
//   then re-apply db/seed_topics.sql in the Supabase SQL Editor.

export const SUBJECTS = [
  { id:'chemistry-9', name:'Chemistry',    icon:'⚗️', color:'#a03030', bg:'rgba(160,48,48,0.07)',   desc:'Atoms, bonds, reactions and electrochemistry', class:9 },
  { id:'physics-9',   name:'Physics',      icon:'⚡', color:'#2c60a0', bg:'rgba(44,96,160,0.07)',   desc:'Motion, forces, energy and waves',             class:9 },
  { id:'biology-9',   name:'Biology',      icon:'🔬', color:'#1a6030', bg:'rgba(26,96,48,0.07)',    desc:'Cell biology, tissues and living systems',     class:9 },
  { id:'math-9',      name:'Mathematics',  icon:'📐', color:'#5040a0', bg:'rgba(80,64,160,0.07)',   desc:'Algebra, geometry and trigonometry',           class:9 },
  { id:'english-9',   name:'English',      icon:'📖', color:'#906020', bg:'rgba(144,96,32,0.07)',   desc:'Grammar, comprehension and writing',           class:9 },
  { id:'urdu-9',      name:'Urdu',         icon:'📜', color:'#205050', bg:'rgba(32,80,80,0.07)',    desc:'Grammar, poetry and prose',                   class:9 },
]

// ─────────────────────────────────────────────────────────────────────────────
// CHEMISTRY 9TH CLASS
// ─────────────────────────────────────────────────────────────────────────────
const CHEM_CHAPTERS = [
  {
    id:'chem9-ch1', title:'States of Matter and Phase Changes', order:1,
    topics:[
      { id:'c9-1-1', title:'What is Chemistry?',                            hasAnim:false,
        exp:"Chemistry is the branch of science that deals with the composition, structure, properties and changes of matter. It explains why iron rusts, why salt dissolves in water, how medicines act in the body and how stars manufacture the elements. Because matter is so varied, chemistry is divided into specialised branches. PHYSICAL CHEMISTRY studies energy changes, kinetics and thermodynamics — how fast and how far reactions go. INORGANIC CHEMISTRY covers every element and compound NOT based on carbon — metals, minerals, salts, ceramics. ORGANIC CHEMISTRY is the chemistry of carbon compounds — fuels, plastics, drugs, food. ENVIRONMENTAL CHEMISTRY studies pollutants in air, water and soil and how to clean them. ANALYTICAL CHEMISTRY answers \"what is in this sample, and how much?\" using instruments and standard procedures. BIOCHEMISTRY is the chemistry of living organisms — proteins, DNA, enzymes, metabolism. NUCLEAR CHEMISTRY deals with reactions in the atomic nucleus — fission, fusion, radioactivity. POLYMER CHEMISTRY studies long-chain molecules like plastics, fibres and rubber. GEOCHEMISTRY applies chemistry to rocks, soils and the Earth. MEDICINAL CHEMISTRY designs molecules that cure disease. ASTROCHEMISTRY studies chemicals in interstellar clouds, comets and planets.",
        keyPoints:[
          'Chemistry studies the composition, structure, properties and changes of matter.',
          'Three classical branches: Physical, Inorganic, Organic.',
          'Applied branches: Analytical, Biochemistry, Environmental.',
          'Modern specialisations: Nuclear, Polymer, Geo, Medicinal, Astrochemistry.',
          'Chemistry sits between physics and biology — it underlies medicine, agriculture and materials.',
        ],
        example:'When a doctor orders a blood test, an analytical chemist measures the glucose, a biochemist explains how insulin lowers it, an organic chemist designed your medicine, a physical chemist worked out how fast it breaks down, and a medicinal chemist invented it in the first place — five branches in one prescription.' },

      { id:'c9-1-2', title:'States of Matter',                              animation:{ template:'states-of-matter', params:{ variant:'kmt' } },
        exp:"Matter is anything that has mass and occupies space. The familiar states are SOLID (fixed shape and volume; particles vibrate in a tight lattice), LIQUID (fixed volume but takes the shape of its container; particles slide past each other), and GAS (no fixed shape or volume; particles move freely and fill the container). A fourth state, PLASMA, is matter at very high temperature where electrons are stripped from atoms — flames, neon signs, lightning and the Sun are plasma. Between these, science has identified several INTERMEDIATE STATES. A SUPERCRITICAL FLUID exists above a substance's critical T and P — it flows like a gas but dissolves like a liquid (supercritical CO₂ is used to decaffeinate coffee). LIQUID CRYSTALS flow like liquids but their molecules align in ordered directions like a solid — the basis of LCD screens. GRAPHENE is a single-atom-thick sheet of carbon with extraordinary 2-D properties. Truly EXOTIC STATES include Bose–Einstein condensates (millions of atoms cooled to almost absolute zero behaving as one quantum object), fermionic condensates, and the quark–gluon plasma recreated in particle accelerators. State changes are called PHASE CHANGES — melting, freezing, vaporisation, condensation, sublimation, deposition.",
        keyPoints:[
          'Three common states: solid, liquid, gas. Plus plasma at very high T.',
          'Intermediate states: supercritical fluids, liquid crystals, graphene.',
          'Exotic states: Bose–Einstein condensates, quark–gluon plasma.',
          'Phase changes — melting, freezing, vaporisation, condensation, sublimation, deposition.',
          'KMT view: states differ only in particle motion and spacing.',
        ],
        example:'A LCD screen on your phone is full of liquid-crystal molecules — they flow like a liquid yet point in ordered directions like a solid. Apply a small voltage and they twist, switching pixels on and off. An entirely different state of matter sitting in your pocket.' },

      { id:'c9-1-3', title:'Element, Compound and Mixture',                 hasAnim:false,
        exp:"An ELEMENT is a pure substance made of only one type of atom and cannot be broken down into simpler substances by chemical means. There are 118 known elements (e.g. Na, O, Fe, Au), each with a unique atomic number. A COMPOUND is a pure substance formed when two or more elements chemically combine in a FIXED mass ratio. The properties of a compound are completely different from those of its constituent elements: H₂O is a calm, life-supporting liquid even though it is built from explosive H₂ and reactive O₂; NaCl is edible salt though sodium metal is violent and chlorine gas is toxic. A MIXTURE contains two or more substances that are physically combined but NOT chemically bonded — the proportions can vary, and the components keep their own properties. Mixtures can be separated by physical methods (filtration, distillation, evaporation, magnetism, chromatography). Mixtures are HOMOGENEOUS when uniform on every scale (air, salt water, brass) and HETEROGENEOUS when not (sand-water, oil-water, granite).",
        keyPoints:[
          'Element → 1 type of atom (Na, O, Fe). 118 known.',
          'Compound → 2+ elements chemically bonded in a FIXED ratio (H₂O, NaCl).',
          'Mixture → 2+ substances physically combined; ratios vary.',
          'Compound = new properties; mixture = components keep their properties.',
          'Mixtures: homogeneous (uniform) or heterogeneous (non-uniform).',
        ],
        example:'Iron filings + sulfur powder mixed = a yellowish-grey mixture (you can pull the iron out with a magnet). Heat them and they react to form iron sulfide (FeS) — a black, magnet-resistant compound. Same atoms, different chemistry.' },

      { id:'c9-1-4', title:'Allotropic Forms of Substances',                hasAnim:false,
        exp:"ALLOTROPES are different physical forms of the same element, in which the atoms are bonded together in different patterns. Because the bonding pattern controls the properties, allotropes of one element can look and behave very differently. OXYGEN has two common allotropes: dioxygen (O₂ — colourless, life-supporting gas we breathe) and ozone (O₃ — pale-blue gas with a sharp smell that filters UV in the upper atmosphere but is a pollutant near the ground). CARBON has the most spectacular allotropes. DIAMOND — every carbon bonded tetrahedrally to four others in a 3-D network — is the hardest natural substance and an electrical insulator. GRAPHITE — flat hexagonal sheets of carbon with weak forces between layers — is soft, slippery and conducts electricity (used in pencils and electrodes). FULLERENES (e.g. C₆₀ \"buckyballs\") are hollow cage molecules. NANOTUBES are rolled-up graphene cylinders. GRAPHENE is a single-atom-thick hexagonal sheet — the strongest material ever measured. SULPHUR has rhombic sulphur (yellow crystals, stable below 96 °C, S₈ rings), monoclinic sulphur (needle-like crystals, stable above 96 °C, also S₈ rings) and plastic sulphur (rubbery, made by quenching molten S in water — long S chains).",
        keyPoints:[
          'Allotropes = different forms of the same element with different bonding.',
          'Oxygen: O₂ (breathing) and O₃ (ozone — UV shield / pollutant).',
          'Carbon: diamond, graphite, fullerenes, nanotubes, graphene.',
          'Diamond — hardest, insulator. Graphite — soft, conducts. Graphene — strongest 2-D material.',
          'Sulphur: rhombic (< 96 °C), monoclinic (> 96 °C), plastic (quenched).',
        ],
        example:'Diamond and graphite are both pure carbon — but one cuts glass and costs thousands per gram, the other writes on paper for a few rupees. The only difference is how the carbon atoms are arranged.' },

      { id:'c9-1-5', title:'Differences between Elements, Compounds and Mixtures', hasAnim:false,
        exp:"The three classes can be told apart by composition, separation, properties and energy. COMPOSITION: an element has only one type of atom; a compound has two or more elements in a FIXED whole-number ratio (H₂O is always 2:1 H:O); a mixture has two or more substances in a VARIABLE ratio (you can make a tea-and-sugar mixture stronger or weaker). SEPARATION: an element cannot be broken down by any chemical means; a compound can be split only by a chemical reaction (electrolysis of water gives H₂ and O₂); a mixture is separated by physical methods (filtration, distillation, evaporation, magnetism). PROPERTIES: a compound has new properties unlike either parent element; a mixture shows the properties of its components. ENERGY: forming a compound either releases or absorbs measurable energy (a chemical change); making a mixture has no significant energy change. MELTING / BOILING POINTS: pure elements and compounds have sharp, fixed melting and boiling points; mixtures melt and boil over a range of temperatures.",
        formula:{
          raw:'Element        →  1 type of atom\nCompound       →  fixed ratio, new properties, chemical separation\nMixture        →  variable ratio, original properties, physical separation',
          symbols:[
            ['fixed ratio', 'e.g. water is always 2H : 1O — never any other'],
            ['variable ratio', 'e.g. salt water can be 1 % or 10 % salt'],
            ['sharp m.p./b.p.', 'pure substance — single fixed temperature'],
          ],
        },
        keyPoints:[
          'Composition: element = 1 atom type; compound = fixed ratio; mixture = variable.',
          'Separation: compound by chemical reaction; mixture by physical method.',
          'Compound has NEW properties; mixture keeps component properties.',
          'Compound formation involves energy; mixing does not.',
          'Pure substances have sharp m.p./b.p.; mixtures melt/boil over a range.',
        ],
        example:'Heat sugar in a pan — it melts at exactly 186 °C and turns to caramel (compound, sharp m.p.). Heat sea water — it boils gradually starting around 100 °C and the temperature keeps rising as water leaves and salt concentrates (mixture, no sharp b.p.).' },

      { id:'c9-1-6', title:'Solution, Colloidal Solution and Suspension',   animation:{ template:'solutions',        params:{ initialMode:'colloid' } },
        exp:"Mixtures are classified by particle size into three categories. A TRUE SOLUTION is a homogeneous mixture in which the solute is broken down to the level of individual atoms, ions or small molecules — particles smaller than 1 nm (10⁻⁹ m). True solutions are transparent, do not settle on standing, cannot be filtered, and do not scatter a light beam. Examples: salt water, sugar water, copper-sulfate solution. A SUSPENSION contains particles larger than 1000 nm (1 µm). It is heterogeneous and usually opaque, particles settle out under gravity, and ordinary filter paper traps them. Examples: muddy water, chalk-water, paint mixed with water. A COLLOID (or colloidal solution) sits between the two — particles are 1 to 1000 nm in size. They are too small to settle and pass straight through filter paper, but they are big enough to SCATTER LIGHT. This is the TYNDALL EFFECT: a beam of light passing through a colloid becomes visible as a streak (sun-rays through fog, headlights in mist, a torch through milk-water). Common colloids: milk (fat in water), fog (water in air), smoke (carbon in air), jelly, mayonnaise, blood.",
        formula:{
          raw:'Particle size:\n   true solution     <  1 nm\n   colloid          1 – 1000 nm\n   suspension       > 1000 nm\nTyndall effect → only colloids/suspensions scatter the beam.',
          symbols:[
            ['nm', 'nanometre (10⁻⁹ m)'],
            ['Tyndall effect', 'scattering of a light beam by colloidal particles'],
          ],
        },
        keyPoints:[
          'True solution: < 1 nm — clear, no scatter, no settling.',
          'Colloid: 1–1000 nm — Tyndall positive, no settling, passes through paper.',
          'Suspension: > 1000 nm — settles out, filterable, often opaque.',
          'Colloid examples: milk, fog, smoke, jelly, blood, mayonnaise.',
          'Tyndall test distinguishes a colloid from a true solution.',
        ],
        example:'Driving through fog at night, your headlights become VISIBLE BEAMS — the tiny water droplets scatter the light. Drive through clean air the same night and the beam is invisible. Same headlight, different mixture types — that\'s the Tyndall effect in action.' },

      { id:'c9-1-7', title:'Saturated and Unsaturated Solutions',           animation:{ template:'solutions',        params:{ initialMode:'saturation' } },
        exp:"How much solute can dissolve in a solvent depends on temperature and on the nature of both. An UNSATURATED solution contains LESS solute than the maximum it could hold at that temperature — adding more solute will continue to dissolve. A SATURATED solution contains exactly the maximum amount of dissolved solute that can coexist with any undissolved solid at that temperature; the rate of dissolution equals the rate of crystallisation, so any extra solute simply remains as undissolved residue. A SUPERSATURATED solution temporarily contains MORE dissolved solute than the saturation amount — produced by carefully cooling a hot saturated solution without disturbance. It is metastable: a single seed crystal, a scratch on the glass or a tiny vibration triggers sudden crystallisation. To MAKE a saturated solution: keep adding solute to the solvent (with stirring) at a fixed temperature until no more will dissolve and excess solid sits at the bottom. The solution above the residue is now saturated. The amount that dissolved per 100 g of solvent at that temperature equals the SOLUBILITY of the solute.",
        keyPoints:[
          'Unsaturated: more solute can still dissolve.',
          'Saturated: at the limit; dissolution rate = crystallisation rate.',
          'Supersaturated: temporarily MORE dissolved than the limit (unstable).',
          'A seed crystal in a supersaturated solution causes instant crystallisation.',
          'Solubility = grams of solute per 100 g solvent in a saturated solution at a given T.',
        ],
        example:'A hand-warmer pad contains a supersaturated sodium-acetate solution. Click the metal disc inside → tiny shock → instant crystallisation → releases heat. Same physics, just the bench-top experiment in your pocket.' },

      { id:'c9-1-8', title:'Effect of Temperature on the Solubility of Solutes', animation:{ template:'solutions', params:{ initialMode:'solubility' } },
        exp:"Temperature is the single most important factor controlling solubility, and SOLIDS and GASES respond in opposite ways. SOLID solutes generally become MORE soluble as temperature increases. The solubility of KNO₃ jumps from about 13 g per 100 g water at 0 °C to over 240 g at 100 °C — that is why hot tea dissolves sugar far better than iced tea. The reason: dissolution of most solids absorbs heat (endothermic), so by Le Chatelier's principle, raising the temperature shifts the equilibrium toward more dissolution. A FEW solids buck the trend (Ce₂(SO₄)₃, Li₂SO₄) because their dissolution is exothermic. GAS solubility, in contrast, ALWAYS DECREASES as temperature rises — heating gives gas molecules enough kinetic energy to escape from the liquid surface. That is why a warm bottle of soda goes flat much faster than a cold one, and why tropical fish struggle in warm water (less dissolved O₂). Plotting solubility vs. T gives a SOLUBILITY CURVE — used industrially to predict crystallisation, recrystallisation and purification.",
        formula:{
          raw:'Solids:  solubility  ↑  with  T   (most cases — endothermic dissolution)\nGases :   solubility  ↓  with  T   (always — particles escape)',
          symbols:[
            ['endothermic', 'reaction that absorbs heat — favoured by raising T'],
            ['solubility curve', 'graph of solubility (g / 100 g water) vs. temperature'],
            ['Le Chatelier', 'heating shifts an endothermic equilibrium toward products'],
          ],
        },
        keyPoints:[
          'Most SOLIDS: solubility increases with rising T.',
          'GASES: solubility decreases with rising T (always).',
          'Reason for solids: dissolution is usually endothermic.',
          'Reason for gases: heat lets molecules escape the liquid.',
          'Warm soda goes flat faster; warm rivers carry less O₂ for fish.',
        ],
        example:'Recrystallisation — a standard purification trick: dissolve impure solid in hot water (high solubility), filter while hot, then cool slowly (low solubility) → pure crystals form, impurities stay behind in the cold mother liquor. Solubility-curve thinking in one step.' },
    ]
  },
  {
    id:'chem9-ch2', title:'Atomic Structure', order:2,
    topics:[
      { id:'c9-2-1', title:'Structure of Atom — Discoveries and the Bohr Model', animation:{ template:'bohr-atom',  params:{} },
        exp:"The modern picture of the atom was pieced together from a century of experiments. DISCOVERY OF ELECTRONS — J.J. Thomson (1897) sealed a low-pressure gas inside a discharge tube and applied a high voltage. A glowing beam (cathode rays) travelled from cathode (−) to anode (+); electric and magnetic fields deflected the beam toward the positive plate. The rays had to carry NEGATIVE charge. Measuring how much they bent gave the charge-to-mass ratio e/m = 1.76 × 10¹¹ C/kg, the same for every gas — these particles, ELECTRONS, exist inside every atom. DISCOVERY OF PROTON — E. Goldstein (1886) modified Thomson's tube by perforating the cathode and saw a fainter beam streaming the OTHER way: positive rays / canal rays. Rutherford later identified the lightest of these positive particles as the PROTON (charge +1, mass ≈ 1 u). DISCOVERY OF NEUTRON — James Chadwick (1932) bombarded beryllium with α-particles and detected an uncharged radiation that knocked protons out of paraffin wax. The new particle, the NEUTRON, has the same mass as a proton but no charge. DISCOVERY OF NUCLEUS — Ernest Rutherford (1911), with Geiger and Marsden, fired α-particles at a thin gold foil. Most passed straight through, a few were deflected, and very rarely (≈1 in 8000) one bounced almost straight back. Conclusion: the atom is mostly empty space; positive charge and almost all the mass are concentrated in a tiny dense core — the NUCLEUS. BOHR'S ATOMIC MODEL (1913) fixed Rutherford's spiral-collapse problem with quantisation: electrons revolve only in certain allowed shells (K, L, M, N… or n = 1, 2, 3, 4…); they do not radiate while in a shell; they absorb or emit a photon only when jumping shells, with ΔE = hν. The maximum number of electrons a shell can hold is 2n² (K = 2, L = 8, M = 18, N = 32).",
        formula:{
          raw:"Cathode rays  →  e/m = 1.76 × 10¹¹ C/kg  (electron)\nCanal rays    →  proton  (+1, ≈ 1 u)\nBe + α       →  neutron  (0, ≈ 1 u)\nBohr:  ΔE = hν       max electrons = 2n²",
          symbols:[
            ['e/m', 'specific charge of electron — same for every gas'],
            ['canal rays', 'positive rays first observed by Goldstein (1886)'],
            ['α-particle', 'helium nucleus used to probe atoms'],
            ['ΔE = hν', 'energy of the photon emitted/absorbed when an electron jumps shells'],
            ['n', 'shell number; capacity = 2n²'],
          ],
        },
        keyPoints:[
          'Electron — Thomson 1897, cathode rays, e/m universal.',
          'Proton — Goldstein 1886 (canal rays); Rutherford named it.',
          'Neutron — Chadwick 1932; uncharged, mass ≈ proton.',
          'Nucleus — Rutherford 1911; tiny, dense, positive; atom is mostly empty.',
          'Bohr (1913): fixed shells K, L, M, N… with capacity 2n²; ΔE = hν between shells.',
        ],
        example:'A sodium-vapour street lamp glows yellow because excited Na electrons fall back to lower Bohr shells and emit a photon at exactly 589 nm — the same shell-jump rule Bohr proposed in 1913 lights up your street tonight.' },

      { id:'c9-2-2', title:'Atomic Number and Mass Number',                 hasAnim:false,
        exp:"Every atom is identified by two integers. The ATOMIC NUMBER (Z) is the number of PROTONS in the nucleus — and, in a neutral atom, also equals the number of electrons. Z is the element's identity card: hydrogen Z = 1, carbon Z = 6, oxygen Z = 8, sodium Z = 11, chlorine Z = 17. Change Z and you change the element. The MASS NUMBER (A) is the total number of NUCLEONS — protons PLUS neutrons — in the nucleus. Because protons and neutrons each have a mass of about 1 atomic mass unit (u) and electrons are nearly weightless by comparison, A is essentially the mass of the atom rounded to the nearest whole number. Number of NEUTRONS = A − Z. Atoms are written in the standard nuclide notation: ᴬZX. Examples: ¹⁶₈O has 8 protons, 8 electrons (neutral), 16 − 8 = 8 neutrons. ²³₁₁Na has 11 protons, 11 electrons, 12 neutrons. ³⁵₁₇Cl has 17 protons, 17 electrons, 18 neutrons. Atoms with the same Z but different A are isotopes (next topic).",
        formula:{
          raw:"Z   =  number of protons  =  number of electrons (neutral atom)\nA   =  protons + neutrons   =  mass number\nN   =  A − Z                =  number of neutrons\n\nNuclide notation:    ᴬ Z X",
          symbols:[
            ['Z', 'atomic number — unique to each element'],
            ['A', 'mass number — total nucleons (protons + neutrons)'],
            ['N', 'neutron number = A − Z'],
            ['X', 'chemical symbol of the element'],
          ],
        },
        keyPoints:[
          'Z = number of protons (and electrons in a neutral atom).',
          'A = mass number = protons + neutrons.',
          'Neutrons = A − Z.',
          'Z is the identity of the element — change it and the element changes.',
          'Notation ᴬZX: e.g. ²³₁₁Na has 11 p, 11 e⁻, 12 n.',
        ],
        example:'In a glass of water (H₂O), every oxygen has Z = 8 — eight protons in the nucleus. Take one proton away and it becomes nitrogen (Z = 7). The element\'s identity is locked to its atomic number.' },

      { id:'c9-2-3', title:'Isotopes and their Masses',                     hasAnim:false,
        exp:"ISOTOPES are atoms of the SAME element (same Z, same chemistry) but with DIFFERENT mass numbers (different A) because they have different numbers of neutrons. HYDROGEN has three isotopes: ¹H (protium — 1 proton, 0 neutrons, ≈ 99.98 %), ²H (deuterium — 1p, 1n) and ³H (tritium — 1p, 2n, radioactive). CARBON: ¹²C (98.9 %, the standard for atomic mass), ¹³C (1.1 %), ¹⁴C (radioactive, used for dating). CHLORINE: ³⁵Cl (75.77 %) and ³⁷Cl (24.23 %). Because neutrons add mass without changing chemistry, all isotopes of an element react identically — but they have different physical properties (mass, density, nuclear stability). RADIOACTIVE ISOTOPES (radioisotopes) have unstable nuclei that decay by emitting α-particles, β-particles or γ-rays, transforming into another element while releasing energy. APPLICATIONS — Medicine: I-131 treats overactive thyroid; Co-60 destroys cancer cells; Tc-99m is used in scans. Archaeology and geology: C-14 dates organic remains up to 50 000 years; U-238 dates rocks billions of years old. Agriculture: P-32 traces fertiliser uptake; γ-irradiation kills food-spoilage bacteria. Industry: detecting leaks in pipelines, measuring sheet thickness. Energy: U-235 fuels nuclear power stations. IONIZATION OF ATOMS BY A RADIOACTIVE SOURCE — α, β and γ radiation carry enough energy to KNOCK ELECTRONS OUT of nearby atoms, leaving behind ionised gas. Detectors such as the Geiger–Müller tube and the smoke alarm in your home work by sensing this ionisation; cells exposed to such radiation can be damaged, which is both how cancer treatment works and why radiation must be handled with care.",
        formula:{
          raw:"Isotopes  →  same Z, different A   (different number of neutrons)\nDecay:   ᴬZX   →   ᴬ⁻⁴Z₋₂Y   +   α     (α-decay loses 2p + 2n)\n         ᴬZX   →   ᴬZ₊₁Y   +   β⁻        (β⁻-decay: n → p + e⁻)\nIonisation:   radiation  +  atom  →  ion  +  e⁻",
          symbols:[
            ['α', 'helium nucleus (²He) — heavy, low penetration, high ionisation'],
            ['β⁻', 'fast electron — moderate penetration'],
            ['γ', 'high-energy photon — very penetrating, used in cancer therapy'],
            ['half-life', 'time for half the radioactive nuclei to decay'],
          ],
        },
        keyPoints:[
          'Isotopes: same Z, different A (different neutron number).',
          'Examples: H (¹H, ²H, ³H); C (¹²C, ¹³C, ¹⁴C); Cl (³⁵Cl, ³⁷Cl).',
          'Same chemistry, different mass and stability.',
          'Radioisotopes decay by α, β or γ emission.',
          'Uses: medicine (I-131, Co-60), dating (C-14, U-238), agriculture (P-32), energy (U-235).',
          'Radiation knocks electrons out of atoms → ionisation (Geiger tube, smoke alarms).',
        ],
        example:'A 5000-year-old wooden tool from Mohenjo-Daro contains a tiny fraction of carbon as ¹⁴C. Measuring how much is left and comparing with the known half-life of 5730 years gives the age of the tool. The same physics — radioactive decay of an isotope — that lets us date the tool also lets a hospital aim Co-60 γ-rays at a tumour.' },

      { id:'c9-2-4', title:'Relative Atomic Mass',                          hasAnim:false,
        exp:"Atoms are far too tiny to weigh on a balance, so chemists use a relative scale tied to a standard atom. The RELATIVE ATOMIC MASS (Ar) of an element is the mass of one atom compared with one-twelfth (1/12) of the mass of a carbon-12 atom. Because most elements occur as a mixture of several isotopes, Ar is in practice the WEIGHTED AVERAGE of the isotopic masses, weighted by their natural abundances. CALCULATION: Ar = Σ (isotopic mass × % abundance) / 100. Example — chlorine has two stable isotopes: ³⁵Cl (mass 35, abundance 75.77 %) and ³⁷Cl (mass 37, abundance 24.23 %). Ar(Cl) = (35 × 75.77 + 37 × 24.23) / 100 = (2651.95 + 896.51) / 100 = 35.45. That is why every periodic table prints \"Cl 35.5\" rather than 35 or 37 — no individual chlorine atom has mass 35.5; the value is the population average. Example — copper: ⁶³Cu (69.2 %) and ⁶⁵Cu (30.8 %). Ar(Cu) = (63 × 69.2 + 65 × 30.8) / 100 = 63.6. Ar values let chemists convert between number of atoms (moles) and grams: the molar mass in g/mol is numerically equal to Ar.",
        formula:{
          raw:"Ar  =  ( Σ  isotopic mass × %abundance )  /  100\n\nAr(Cl) = (35 × 75.77 + 37 × 24.23) / 100 = 35.45\nAr(Cu) = (63 × 69.2 + 65 × 30.8) / 100 = 63.6",
          symbols:[
            ['Ar', 'relative atomic mass (no units — it is a ratio)'],
            ['¹²C', 'carbon-12 — the standard reference (assigned exactly 12)'],
            ['% abundance', 'natural fraction of each isotope, in percent'],
            ['Σ', 'sum over all stable isotopes of the element'],
          ],
        },
        keyPoints:[
          'Ar = mass of atom ÷ (1/12 × mass of ¹²C). It is a RATIO — no units.',
          'For a multi-isotope element, Ar is a weighted average over abundances.',
          'Ar = Σ (isotopic mass × % abundance) / 100.',
          'Cl: 75.77 % ³⁵Cl + 24.23 % ³⁷Cl  →  Ar = 35.45.',
          'Molar mass (g/mol) is numerically equal to Ar.',
        ],
        example:'No single chlorine atom weighs 35.5 u — every individual atom is either 35 or 37. The 35.5 on the periodic table is the population average across the natural mix of isotopes, exactly like the average height of a class is not anyone\'s actual height.' },
    ]
  },
  {
    id:'chem9-ch3', title:'Periodic Table and Periodicity', order:3,
    topics:[
      { id:'c9-3-1', title:'History of the Periodic Table',                 animation:{ template:'periodic-trends',  params:{ trend:'cat' } },
        exp:"Döbereiner (1829) noticed groups of three elements with similar properties (Cl, Br, I — the halogen triad) where the middle element's atomic mass is roughly the average of the other two. Newlands (1864) arranged elements by increasing mass and noticed that the eighth element resembled the first — he called this the Law of Octaves, but it broke down beyond calcium. Mendeleev (1869) made the great leap: he arranged 63 known elements in order of atomic mass, lined up elements with similar chemistry into vertical groups, and (crucially) left gaps for elements that had not yet been discovered, even predicting their properties. When eka-silicon (germanium) was found in 1886 with exactly the predicted properties, his table was vindicated. Moseley (1913), using X-ray spectra, showed that atomic number (number of protons) — not atomic mass — is the true ordering parameter. This fixed the few anomalies in Mendeleev's table and gave us the modern periodic law.",
        keyPoints:[
          'Döbereiner (1829) — triads of similar elements.',
          'Newlands (1864) — Law of Octaves (every 8th element similar).',
          'Mendeleev (1869) — arranged by atomic MASS, left gaps for undiscovered elements.',
          'Moseley (1913) — re-arranged by atomic NUMBER (modern law).',
          'Modern table: 118 elements, 7 periods, 18 groups.',
        ],
        example:"Mendeleev's gap for 'eka-silicon' (atomic mass ≈ 72) was filled six years later by germanium (Ge, mass 72.6) — almost exactly his predicted density and oxide formula. The gaps were a falsifiable prediction, and they came true." },

      { id:'c9-3-2', title:'Modern Periodic Law',                            animation:{ template:'periodic-trends',  params:{ trend:'cat' } },
        exp:'The Modern Periodic Law states: "Physical and chemical properties of elements are a periodic function of their atomic numbers." Atomic number = number of protons = number of electrons (in a neutral atom). When elements are arranged in order of increasing atomic number, similar properties recur at regular intervals because elements with the same number of valence electrons fall into the same vertical column (group). The modern table has 7 periods (horizontal rows) and 18 groups (vertical columns). For main-group elements, the period number equals the number of occupied electron shells, and the group number equals the number of valence electrons (Group 1 = 1 valence e⁻, Group 17 = 7 valence e⁻, Group 18 = 8 valence e⁻ — except He which has 2). The s-block (groups 1, 2), p-block (13–18), d-block (3–12, transition metals), and f-block (lanthanides, actinides) reflect the orbital being filled.',
        formula:{
          raw:'Period number  =  number of electron shells\nGroup number    =  number of valence electrons (main groups)',
          symbols:[
            ['period', 'horizontal row in the table'],
            ['group',  'vertical column in the table'],
            ['valence electrons', 'electrons in the outermost shell — control chemistry'],
          ],
        },
        keyPoints:[
          'Properties repeat as a function of atomic NUMBER (not mass).',
          'Same group → same valence electrons → similar chemistry.',
          'Period number = shells.  Group number = valence e⁻ (main groups).',
          'Blocks: s (1–2), p (13–18), d (3–12), f (la/ac).',
        ],
        example:'Sodium (Na, group 1) and potassium (K, group 1) both fizz in water producing H₂ — same outer-shell behaviour, two periods apart. That is the periodic law in action.' },

      { id:'c9-3-3', title:'Periodic Trends — Atomic Radius',               animation:{ template:'periodic-trends',  params:{ trend:'r' } },
        exp:'Atomic radius is half the distance between the nuclei of two bonded atoms of the same element. Across a period (left → right) the atomic radius DECREASES. The reason: each step adds one proton to the nucleus and one electron to the SAME shell — the higher nuclear charge pulls all electrons in tighter, so the atom shrinks. Down a group (top → bottom) the atomic radius INCREASES, because each new period adds an entirely new electron shell, and inner electrons partly shield the outer ones from the nucleus, so the outer electrons sit farther out. Combining both rules: the largest atoms are in the bottom-left of the table (Cs, Fr), the smallest atoms are in the top-right (F, He). Atomic radius is measured in picometres (1 pm = 10⁻¹² m). Typical values: H ≈ 53 pm, Cs ≈ 260 pm.',
        formula:{
          raw:'Atomic radius  ↓ across a period  →   ( more protons, same shell  ⇒  stronger pull )\nAtomic radius  ↑ down a group     →   ( extra shell + shielding  ⇒  electrons farther out )',
          symbols:[
            ['period', 'horizontal row → moving right adds protons (radius shrinks)'],
            ['group',  'vertical column → moving down adds shells (radius grows)'],
            ['shielding','inner electrons reducing the effective nuclear pull on outer electrons'],
          ],
        },
        keyPoints:[
          'Atomic radius DECREASES across a period (→).',
          'Atomic radius INCREASES down a group (↓).',
          'Largest atoms: bottom-left (Cs, Fr).',
          'Smallest atoms: top-right (F, He).',
          'Cause: nuclear charge vs. shell count + shielding.',
        ],
        example:'Lithium (3 shells, Li radius 167 pm) is much smaller than caesium (6 shells, Cs radius 265 pm) — the same group 1 metals, but Cs is 60 % bigger because of the extra shells.' },

      { id:'c9-3-4', title:'Periodic Trends — Ionization Energy',           animation:{ template:'periodic-trends',  params:{ trend:'ie' } },
        exp:'Ionization energy (IE) is the minimum energy required to remove one electron from an isolated, gaseous atom: X(g) → X⁺(g) + e⁻. Across a period IE INCREASES — the nuclear charge grows, atoms shrink, and the outer electron is held more tightly. Down a group IE DECREASES — the outer electron is farther from the nucleus and is shielded by more inner electrons, so it is easier to remove. The highest IE in any period belongs to the noble gas (full shell, very stable). The lowest IE in any period belongs to the alkali metal (one loosely-held outer electron). After removing one electron, the next is harder to remove (second IE > first IE), and removing an electron from a noble-gas configuration jumps to a much larger value. IE is measured in kJ/mol or eV.',
        formula:{
          raw:'IE :   X(g)  →  X⁺(g)  +  e⁻        (energy IN — endothermic)\nIE  ↑ across a period   ·   IE  ↓ down a group',
          symbols:[
            ['IE', 'first ionisation energy (kJ/mol)'],
            ['X(g)', 'isolated gaseous atom'],
            ['X⁺(g)','gaseous cation (lost one electron)'],
            ['e⁻', 'electron removed'],
          ],
        },
        keyPoints:[
          'IE = energy to remove an electron from a gaseous atom.',
          'Across a period → IE increases.',
          'Down a group ↓ IE decreases.',
          'Noble gases — highest IE (full shells).',
          'Alkali metals — lowest IE (loose outer electron).',
        ],
        example:'A flame test glows yellow for sodium because heat easily removes / excites Na\'s loose outer electron (IE = 496 kJ/mol). Doing the same to a noble gas like argon takes far more energy (IE = 1521 kJ/mol) — the gas-discharge tubes have to run at high voltage.' },

      { id:'c9-3-5', title:'Periodic Trends — Electronegativity',           animation:{ template:'periodic-trends',  params:{ trend:'en' } },
        exp:'Electronegativity (EN) is the tendency of an atom to attract the SHARED pair of electrons in a covalent bond toward itself. Linus Pauling assigned values on a relative scale where fluorine, the most electronegative element, has EN = 3.98 (often rounded to 4.0), and caesium / francium are the least electronegative at ≈ 0.7. Across a period EN INCREASES — atoms shrink and nuclear pull rises. Down a group EN DECREASES — outer electrons are farther from the nucleus and shielded by inner shells. Noble gases generally have no electronegativity assigned (they form almost no bonds). The size of the EN difference between two bonded atoms predicts bond type: ΔEN < 0.5 → non-polar covalent (H-H, C-H), 0.5 ≤ ΔEN < 1.7 → polar covalent (H-O, H-Cl), ΔEN ≥ 1.7 → ionic (Na-Cl, K-F).',
        formula:{
          raw:'ΔEN  =  | EN(A)  −  EN(B) |\nΔEN < 0.5      →   non-polar covalent\n0.5 ≤ ΔEN < 1.7 →   polar covalent\nΔEN ≥ 1.7      →   ionic',
          symbols:[
            ['EN(A), EN(B)', 'electronegativity values of the two atoms (Pauling scale)'],
            ['ΔEN', 'absolute difference between them — predicts bond character'],
          ],
        },
        keyPoints:[
          'EN = atom\'s pull on a SHARED electron pair.',
          'Pauling scale: F = 3.98 (highest), Cs ≈ 0.7 (lowest).',
          'EN ↑ across a period.   EN ↓ down a group.',
          'ΔEN ≥ 1.7 → ionic bond.',
          '0.5 ≤ ΔEN < 1.7 → polar covalent.   ΔEN < 0.5 → non-polar covalent.',
        ],
        example:'In water (H-O), ΔEN = 3.44 − 2.20 = 1.24 → polar covalent → water is a polar molecule that dissolves salts. In methane (C-H), ΔEN = 2.55 − 2.20 = 0.35 → non-polar → methane does not dissolve in water.' },
    ]
  },
  {
    id:'chem9-ch4', title:'Structure of Molecules', order:4,
    topics:[
      { id:'c9-4-1', title:'Chemical Bond and Ionic Bond',                  animation:{ template:'ionic-bond',       params:{} },
        exp:"A chemical bond is the attractive force that holds two or more atoms together in a molecule, ion or crystal. Atoms bond because the bonded state has lower energy than the separate atoms — they are usually trying to reach a noble-gas (full outer shell) configuration. The IONIC bond forms by COMPLETE TRANSFER of one or more electrons from a metal (low ionisation energy) to a non-metal (high electronegativity). The atom that loses electrons becomes a positive ion (cation); the atom that gains becomes a negative ion (anion). The two ions are then held together by electrostatic attraction. Classic example: Na (2, 8, 1) gives one electron to Cl (2, 8, 7), producing Na⁺ (2, 8) and Cl⁻ (2, 8, 8) — both with a noble-gas configuration. Millions of these ion pairs assemble into a 3-D crystal lattice (NaCl). Properties of ionic compounds: high melting and boiling points, hard but brittle, soluble in water, conduct electricity only when dissolved or molten (because the ions need to be free to move).",
        formula:{
          raw:'Na  +  Cl   →   Na⁺  +  Cl⁻   →   Na⁺Cl⁻ (lattice)\nΔEN ≥ 1.7   ⇒   ionic bond',
          symbols:[
            ['Na', 'metal — loses 1 electron'],
            ['Cl', 'non-metal — gains 1 electron'],
            ['Na⁺','sodium cation (2, 8) — Ne configuration'],
            ['Cl⁻','chloride anion (2, 8, 8) — Ar configuration'],
            ['ΔEN','electronegativity difference; ≥ 1.7 → ionic'],
          ],
        },
        keyPoints:[
          'Ionic bond = COMPLETE transfer of electrons (metal → non-metal).',
          'Cation = +ve (lost electrons).  Anion = −ve (gained electrons).',
          'Both ions reach noble-gas configuration.',
          'High m.p./b.p., brittle, conduct electricity when molten/dissolved.',
          'Forms when ΔEN ≥ 1.7.',
        ],
        example:'Table salt (NaCl). Each pinch you sprinkle on food is a giant 3-D lattice of Na⁺ and Cl⁻ ions held by ionic bonds — that\'s why salt has a high melting point (801 °C) but dissolves easily in water.' },

      { id:'c9-4-2', title:'Covalent Bond',                                 animation:{ template:'covalent-bond',    params:{} },
        exp:'A covalent bond forms by SHARING of electron pairs between two non-metal atoms. Each atom contributes electrons to the shared pair; both atoms count the shared electrons as theirs, so both reach a noble-gas configuration. A SINGLE bond = 1 shared pair (2 electrons): H-H, H-Cl, Cl-Cl. A DOUBLE bond = 2 shared pairs (4 electrons): O=O in O₂, C=O in CO₂. A TRIPLE bond = 3 shared pairs (6 electrons): N≡N in N₂, C≡C in ethyne. More shared pairs → shorter, stronger bond. Compared with ionic compounds, covalent (molecular) compounds usually have low melting and boiling points (weak forces between molecules), do not conduct electricity (no free ions or electrons), and are often soluble in non-polar solvents. The covalent bond itself is very strong; what is weak is the inter-molecular force between separate molecules.',
        formula:{
          raw:'A·  +  ·B   →   A : B    (one shared pair = single bond)\nDouble bond  →  A :: B           Triple bond  →  A ::: B\nΔEN < 1.7   ⇒   covalent bond',
          symbols:[
            ['·', 'an unpaired valence electron (Lewis dot)'],
            [':', 'a shared pair (= 1 covalent bond)'],
            ['ΔEN','electronegativity difference; < 1.7 favours covalent'],
          ],
        },
        keyPoints:[
          'Covalent bond = SHARING of electron pairs (non-metal + non-metal).',
          'Single = 1 pair, double = 2 pairs, triple = 3 pairs.',
          'More pairs → shorter & stronger bond.',
          'Low m.p./b.p., poor conductors, often soluble in non-polar solvents.',
          'Examples: H₂O (single), CO₂ (double), N₂ (triple).',
        ],
        example:'The oxygen you breathe is O₂ — two oxygen atoms held by a DOUBLE covalent bond (O=O). It\'s a gas at room temperature because individual O₂ molecules barely attract each other.' },

      { id:'c9-4-3', title:'Polar and Non-polar Covalent Bonds',            animation:{ template:'covalent-bond',    params:{} },
        exp:'Whether a covalent bond is polar or non-polar depends on the electronegativity difference (ΔEN) of the two atoms it joins. NON-POLAR covalent bond: ΔEN ≤ 0.4 (often called 0). The shared pair is split equally — there is no charge separation. Examples: H-H, Cl-Cl, O=O, C-H. POLAR covalent bond: 0.4 < ΔEN < 1.7. The shared pair is pulled closer to the more electronegative atom, leaving it slightly negative (δ⁻) and the other atom slightly positive (δ⁺). Examples: H-Cl (ΔEN 0.96), H-O in water (ΔEN 1.24), N-H in ammonia. Whether a whole MOLECULE is polar also depends on its shape: CO₂ has two polar C=O bonds but the molecule is linear, so the dipoles cancel — overall non-polar. H₂O has two polar O-H bonds plus a bent shape, so the dipoles add up — overall polar. Polar molecules dissolve other polar substances and have higher boiling points than similarly-sized non-polar molecules.',
        formula:{
          raw:'ΔEN  =  |EN(A) − EN(B)|\n≤ 0.4         →   non-polar covalent\n0.4 – 1.7    →   polar covalent      (δ⁺ — δ⁻)\n≥ 1.7         →   ionic',
          symbols:[
            ['δ⁺', 'partial positive charge (less-electronegative atom)'],
            ['δ⁻', 'partial negative charge (more-electronegative atom)'],
            ['ΔEN', 'electronegativity difference (Pauling scale)'],
          ],
        },
        keyPoints:[
          'Non-polar: equal sharing (ΔEN ≤ 0.4).  Examples: H₂, O₂, CH₄.',
          'Polar: unequal sharing (0.4 < ΔEN < 1.7).  δ⁺ ↔ δ⁻.',
          'Molecule polarity also depends on SHAPE.',
          'Water is polar: bent shape → dipoles add up.',
          'CO₂ has polar bonds but is overall non-polar (linear, cancels out).',
        ],
        example:'Oil and water do not mix because water molecules are polar and oils are non-polar — "like dissolves like." Salt (ionic) and sugar (lots of polar O-H bonds) DO dissolve in water for the same reason.' },

      { id:'c9-4-4', title:'Coordinate Covalent Bond',                      animation:{ template:'covalent-bond',    params:{} },
        exp:'A coordinate (or dative) covalent bond is a special covalent bond in which BOTH shared electrons are donated by ONE atom — the donor — while the other atom — the acceptor — provides only an empty orbital. The donor must have at least one lone pair of electrons; the acceptor must have an empty orbital ready to receive them. Once the bond has formed, it is identical to any other covalent bond — the special arrow notation A → B (from donor to acceptor) is just a reminder of the origin. Classic examples: (1) Ammonium ion NH₄⁺ — neutral NH₃ donates its lone pair to H⁺. (2) Hydronium ion H₃O⁺ — H₂O donates its lone pair to H⁺. (3) Tetrachloroaluminate AlCl₄⁻ — Cl⁻ donates a lone pair into the empty orbital of AlCl₃. Coordinate bonds are the basis of complex-ion chemistry and many catalytic processes.',
        formula:{
          raw:'Donor (lone pair)   :    +   :Acceptor (empty orbital)   →   Donor → Acceptor\nNH₃  +  H⁺   →   NH₄⁺',
          symbols:[
            [':', 'lone pair on the donor'],
            ['→', 'coordinate-bond arrow — points donor to acceptor'],
            ['Donor', 'has lone pair to give'],
            ['Acceptor', 'has empty orbital to accept it'],
          ],
        },
        keyPoints:[
          'Both shared electrons come from ONE atom (the donor).',
          'Donor must have a lone pair; acceptor must have an empty orbital.',
          'After formation, indistinguishable from a normal covalent bond.',
          'Examples: NH₄⁺, H₃O⁺, AlCl₄⁻.',
        ],
        example:'When you mix an acid with ammonia, the H⁺ ion has no electrons to share, but NH₃ has a lone pair. NH₃ donates the pair → NH₄⁺ — that single coordinate bond is why ammonium salts (fertilisers, ammonium chloride) exist.' },

      { id:'c9-4-5', title:'Metallic Bond',                                 animation:{ template:'metallic-bond',    params:{} },
        exp:'Metals have low ionisation energies, so they release their valence electrons very easily. In a chunk of metal, every atom contributes its valence electrons to a shared, delocalised pool — the so-called "sea of electrons" — and what is left of each atom (a positive metal ion) sits in a regular 3-D lattice surrounded by this sea. The electrostatic attraction between the lattice of cations and the mobile electron cloud is the metallic bond. This single picture explains every characteristic property of metals: HIGH ELECTRICAL CONDUCTIVITY (free electrons drift under a voltage); HIGH THERMAL CONDUCTIVITY (electrons carry kinetic energy quickly through the lattice); MALLEABILITY and DUCTILITY (layers of cations can slide past each other while the electron sea redistributes — bonds do not break); LUSTRE (free electrons reflect light at almost any wavelength); high tensile strength and high melting points (the bond is not directional and is generally strong).',
        formula:{
          raw:'M (metal atom)   →   M ⁿ⁺ (cation in lattice)   +   n e⁻  (delocalised)\nMetallic bond  =  electrostatic pull between cation lattice ↔ electron sea',
          symbols:[
            ['M', 'metal atom (Na, Cu, Fe, …)'],
            ['Mⁿ⁺','metal cation in the lattice (n = number of valence electrons released)'],
            ['e⁻','delocalised valence electron — not stuck on one atom'],
          ],
        },
        keyPoints:[
          'Sea of delocalised valence electrons around a lattice of M⁺ cations.',
          'Conducts electricity → free electrons drift.',
          'Conducts heat → electrons carry kinetic energy.',
          'Malleable & ductile → cation layers slide; sea adjusts.',
          'Shiny → free electrons reflect light.',
        ],
        example:'A copper wire conducts electricity because the moment you connect a battery, copper\'s sea of electrons drifts toward the + terminal — that drift IS the current. The wire bends without snapping because the cation layers can slide.' },
    ]
  },
  {
    id:'chem9-ch5', title:'Physical States of Matter', order:5,
    topics:[
      { id:'c9-5-1', title:'Kinetic Molecular Theory',                      animation:{ template:'states-of-matter', params:{ variant:'kmt' } },
        exp:'Kinetic Molecular Theory (KMT) is a microscopic model that explains macroscopic behaviour of matter — especially gases. Its postulates: (1) Matter is made of tiny particles (atoms / molecules) in constant random motion. (2) For an ideal gas, the volume of the particles themselves is negligible compared with the volume of the container. (3) There are no attractive or repulsive forces between ideal-gas particles between collisions. (4) Collisions between particles, and between particles and the container walls, are perfectly elastic — no kinetic energy is lost. (5) The average kinetic energy of the particles is directly proportional to the absolute (Kelvin) temperature. KMT explains why gases exert pressure (collisions on container walls), why gases expand on heating (faster particles need more space at constant pressure), and why diffusion happens (random thermal motion). For solids, the particles are locked in a lattice and only vibrate; for liquids they vibrate and slide.',
        formula:{
          raw:'KE_avg  =  (3/2) k_B T\nP V  =  n R T   (ideal-gas equation, derived from KMT)',
          symbols:[
            ['KE_avg', 'average kinetic energy of one particle (J)'],
            ['k_B', 'Boltzmann constant 1.38 × 10⁻²³ J/K'],
            ['T', 'absolute temperature in Kelvin (K = °C + 273)'],
            ['P, V, n, R', 'pressure, volume, moles, ideal-gas constant'],
          ],
        },
        keyPoints:[
          'Particles are always in random motion.',
          'KE_avg ∝ T (Kelvin).',
          'Ideal-gas particles have negligible size and no attractions.',
          'Collisions are perfectly elastic.',
          'Pressure = particles hitting the walls.',
        ],
        example:'A balloon shrinks when you put it in the freezer because the cold air inside has lower KE — slower collisions on the walls, less pressure pushing outward, balloon contracts.' },

      { id:'c9-5-2', title:"Boyle's Law",                                   animation:{ template:'gas-law',          params:{ law:'boyle' } },
        exp:"Boyle's Law (Robert Boyle, 1662): at constant temperature and for a fixed mass of gas, the volume is inversely proportional to the pressure. Squeeze a gas to half its volume and the pressure doubles. Mathematically: P ∝ 1/V, equivalently PV = constant, or for two states of the same gas at the same temperature: P₁V₁ = P₂V₂. Mechanism (KMT view): same number of particles in a smaller volume hit the walls more often → higher pressure. A graph of P vs. V is a hyperbola; a graph of P vs. 1/V is a straight line through the origin, which is the standard test that a gas obeys Boyle's law. Real gases obey it well at moderate pressures and high temperatures.",
        formula:{
          raw:'P  ∝  1 / V        ⇒        P V  =  constant\nP₁ V₁  =  P₂ V₂          (constant T, fixed n)',
          symbols:[
            ['P', 'pressure (Pa, atm, mmHg)'],
            ['V', 'volume (L, m³)'],
            ['T', 'temperature — held CONSTANT in Boyle\'s law'],
            ['n', 'moles of gas — also held constant'],
          ],
        },
        keyPoints:[
          'At constant T, P × V = constant.',
          'Squeeze the volume → pressure rises.',
          'P-vs-V graph: hyperbola.',
          'P-vs-1/V graph: straight line through origin.',
          'Holds for fixed mass of gas at constant temperature.',
        ],
        example:'A bicycle pump: pushing the piston down halves the volume of trapped air, so the pressure roughly doubles — that\'s how the tyre gets inflated.' },

      { id:'c9-5-3', title:"Charles's Law",                                 animation:{ template:'gas-law',          params:{ law:'charles' } },
        exp:"Charles's Law (Jacques Charles, 1787): at constant pressure and for a fixed mass of gas, the volume is directly proportional to the absolute (Kelvin) temperature. Mathematically: V ∝ T, V/T = constant, or V₁/T₁ = V₂/T₂. Temperature must be in KELVIN — using Celsius gives nonsense answers. Mechanism (KMT view): heating the gas raises the average KE, particles move faster and hit the walls harder; if the pressure must stay constant, the gas must expand to keep the wall-collision rate the same. Extrapolating V vs. T (in Kelvin) for any ideal gas gives V = 0 at T = 0 K — this is how absolute zero (−273 °C) was discovered.",
        formula:{
          raw:'V  ∝  T (in Kelvin)        ⇒        V / T  =  constant\nV₁ / T₁  =  V₂ / T₂          (constant P, fixed n)\nT(K)  =  T(°C)  +  273',
          symbols:[
            ['V', 'volume (L, m³)'],
            ['T', 'absolute temperature in Kelvin'],
            ['P', 'pressure — held CONSTANT in Charles\'s law'],
          ],
        },
        keyPoints:[
          'At constant P, V / T = constant (T in Kelvin).',
          'Heat → expand.   Cool → shrink.',
          'Graph V vs. T is a straight line through (0 K, 0 L).',
          'Always convert °C to K before calculating.',
          'Predicts absolute zero at − 273 °C.',
        ],
        example:'A hot-air balloon rises because heating the air inside raises its volume per gram — the air becomes less dense than the outside, so the balloon floats up.' },

      { id:'c9-5-4', title:'Properties of Liquids — Evaporation and Boiling', animation:{ template:'states-of-matter', params:{ variant:'phase' } },
        exp:'Both evaporation and boiling are liquid-to-gas phase changes, but they happen differently. EVAPORATION occurs only at the SURFACE of a liquid, at any temperature below the boiling point. The fastest-moving surface molecules have enough energy to escape into the air; the rest of the liquid cools down because it has lost its hottest molecules — this is why sweat cools you. Rate of evaporation increases with higher temperature, larger surface area, lower humidity, and faster air movement. BOILING happens THROUGHOUT the liquid, only when its vapour pressure equals the atmospheric pressure above it; bubbles of vapour form inside the liquid and rise to the surface. The temperature at which this happens is the boiling point. Lower atmospheric pressure → lower boiling point (water boils at about 70 °C on Mt. Everest); higher pressure → higher boiling point (a pressure cooker reaches ~ 120 °C). All phase changes that go from a more ordered state (solid) to a less ordered state (gas) absorb heat — they are endothermic.',
        formula:{
          raw:'Boiling point  is the T at which   vapour pressure  =  atmospheric pressure\nLatent heat of vaporisation  L_v  =  energy per kg to turn liquid → gas at b.p.',
          symbols:[
            ['L_v', 'latent heat of vaporisation (J/kg)'],
            ['vapour pressure', 'pressure of gas above its own liquid'],
            ['atmospheric pressure', 'external pressure pushing on the liquid'],
          ],
        },
        keyPoints:[
          'Evaporation: at the surface, any T below b.p. — slow & cooling.',
          'Boiling: throughout the liquid, at b.p. — fast, with bubbles.',
          'Boiling point depends on PRESSURE — high P → high b.p.',
          'Both are endothermic (absorb heat).',
          'Higher T, larger surface area, drier air → faster evaporation.',
        ],
        example:'Wet clothes dry on a clothesline (evaporation) without anyone "boiling" them. A pressure cooker, by trapping steam, raises the pressure inside, which raises water\'s boiling point — food cooks faster at ~ 120 °C than at 100 °C.' },

      { id:'c9-5-5', title:'Diffusion and Effusion of Gases',               animation:{ template:'diffusion',        params:{} },
        exp:"DIFFUSION is the spontaneous spreading and mixing of one gas through another (or through empty space) caused by random molecular motion — no stirring required. EFFUSION is the escape of gas particles through a tiny hole into a vacuum. Both depend on the speed of the molecules, which (from KMT) goes as 1/√M, where M is the molar mass — light molecules move faster on average. Graham's Law of Diffusion (1846): rate of diffusion of gas A ÷ rate of diffusion of gas B = √(M_B / M_A). Example: NH₃ (M = 17) diffuses faster than HCl (M = 36.5) by a factor of √(36.5/17) ≈ 1.46. When the two gases meet from opposite ends of a tube, they react to form a white ring of NH₄Cl which forms CLOSER TO THE HCl end — because NH₃ has travelled further in the same time.",
        formula:{
          raw:'Rate_A  /  Rate_B   =   √( M_B  /  M_A )       (Graham\'s Law)',
          symbols:[
            ['Rate_A, Rate_B', 'rate of diffusion (or effusion) of gas A or B'],
            ['M_A, M_B', 'molar masses of the two gases (g/mol)'],
            ['√', 'square-root — note the swap of subscripts'],
          ],
        },
        keyPoints:[
          'Diffusion: gases mixing through random motion (no help).',
          'Effusion: gases escaping through a tiny hole.',
          'Lighter gas (smaller M) diffuses faster.',
          'Graham\'s Law: Rate ∝ 1 / √M.',
          'NH₃ + HCl tube: white NH₄Cl ring forms closer to HCl.',
        ],
        example:'Open a bottle of perfume in one corner of a room — within minutes you can smell it across the room. That is diffusion: perfume molecules randomly walk through the air until they reach your nose. Lighter molecules (e.g. ethanol) get there a bit faster than heavier ones.' },
    ]
  },
  {
    id:'chem9-ch6', title:'Solutions', order:6,
    topics:[
      { id:'c9-6-1', title:'Solutions, Solute and Solvent',                 animation:{ template:'solutions',        params:{ initialMode:'dissolution' } },
        exp:'A solution is a HOMOGENEOUS mixture of two or more substances — its composition is uniform on every scale you can measure. The component present in the larger amount is called the solvent; the component(s) in smaller amount are the solute(s). Familiar example: in salt water, water is the solvent and salt is the solute. Aqueous (aq) solutions use water as solvent — by far the most common in chemistry. Non-aqueous solutions use organic solvents like alcohol, acetone or hexane. Solutions can occur in any combination of states: solid in liquid (sugar in water), gas in liquid (CO₂ in soda), liquid in liquid (vinegar = acetic acid in water), gas in gas (air = N₂ + O₂ + Ar + …), and even solid in solid (alloys like brass and steel).',
        keyPoints:[
          'Solution = homogeneous mixture; uniform on every scale.',
          'Solvent = larger amount.   Solute = smaller amount.',
          'Aqueous solution → solvent is water (the most common case).',
          'Solutions exist in every state combination — solid, liquid, or gas in another.',
          'Air, brass, soda water, salt water — all solutions.',
        ],
        example:'Brass is an alloy — a SOLID solution of zinc dissolved in copper. Same definition as salt-water, just different states.' },

      { id:'c9-6-2', title:'Concentration of Solutions',                    animation:{ template:'solutions',        params:{ initialMode:'dissolution' } },
        exp:'Concentration is a quantitative measure of how much solute is present per unit of solvent or solution. Common expressions: (1) Percent by mass = (mass of solute / mass of solution) × 100. Used for laboratory preparations: a 10 % NaCl solution = 10 g NaCl + 90 g water = 100 g solution. (2) Percent by volume = (volume of solute / volume of solution) × 100; used for liquid-in-liquid solutions like alcohol-water. (3) Molarity, M = moles of solute / litres of SOLUTION. The most-used unit in chemistry: 1 M NaOH = 40 g NaOH dissolved and made up to 1 L total. (4) Molality, m = moles of solute / kg of SOLVENT. Used when temperature changes matter, because mass does not change with temperature whereas volume does. (5) Parts per million (ppm) = (mass of solute / mass of solution) × 10⁶ — used for very dilute solutions, e.g. fluoride in drinking water.',
        formula:{
          raw:'%(m/m)  =  (mass solute / mass solution) × 100\nMolarity (M)  =  moles solute / litres solution\nMolality (m)  =  moles solute / kg solvent\nppm  =  (mass solute / mass solution) × 10⁶',
          symbols:[
            ['%(m/m)', 'percent by mass'],
            ['M',     'mol / L  — depends on volume (changes with T)'],
            ['m',     'mol / kg — independent of temperature'],
            ['ppm',   'parts per million — used for very dilute solutions'],
          ],
        },
        keyPoints:[
          'Percent: by mass or by volume, ×100.',
          'Molarity (M): moles of solute per LITRE of solution.',
          'Molality (m): moles of solute per KILOGRAM of solvent.',
          'ppm for very dilute (< 0.1 %).',
          'Molarity changes with T (volume expands); molality does not.',
        ],
        example:'A 0.9 % saline drip in hospitals = 9 g NaCl in 1 L water — this matches the salt concentration in blood, so it does not damage red blood cells.' },

      { id:'c9-6-3', title:'Solubility and its Factors',                    animation:{ template:'solutions',        params:{ initialMode:'solubility' } },
        exp:'Solubility is the maximum amount of solute (usually in grams) that can dissolve in 100 g of solvent at a stated temperature to form a saturated solution. It is a property, not a rate — it tells you the limit, not how fast. Factors affecting solubility: (1) Nature of solute and solvent: "LIKE DISSOLVES LIKE" — polar solvents dissolve polar/ionic solutes (water dissolves NaCl, sugar); non-polar solvents dissolve non-polar solutes (hexane dissolves oils). (2) Temperature: most solid solutes become MORE soluble in water as T rises (sugar dissolves better in hot tea); a few do the opposite (Ce₂(SO₄)₃). Gas solubility DECREASES as T rises — that is why warm soda goes flat fast and why pollution-warmed rivers carry less oxygen for fish. (3) Pressure: only matters for gases. Higher pressure → more gas dissolves (Henry\'s Law). That is what gives soda its fizz: bottled under high CO₂ pressure, gas escapes when you open the cap.',
        formula:{
          raw:'Solubility  =  max grams of solute  ÷  100 g solvent  (at a given T)\nLike dissolves like.\nGases (Henry):   c  ∝  P',
          symbols:[
            ['c', 'concentration of dissolved gas'],
            ['P', 'partial pressure of the gas above the liquid'],
            ['T', 'temperature — usually quoted at 25 °C'],
          ],
        },
        keyPoints:[
          'Solubility = max g solute / 100 g solvent at stated T.',
          '"Like dissolves like" (polar↔polar, non-polar↔non-polar).',
          'Most solids → more soluble at higher T.',
          'Gases → LESS soluble at higher T.',
          'Gases → MORE soluble at higher P (Henry\'s Law).',
        ],
        example:'Open a bottle of cold soda gently → small fizz. Open a warm one violently → big fizz, fast loss. The warmer drink holds less CO₂ (lower solubility at high T) and the pressure release dumps more of it.' },

      { id:'c9-6-4', title:'Saturated, Unsaturated and Supersaturated',     animation:{ template:'solutions',        params:{ initialMode:'saturation' } },
        exp:'Three terms describe how full a solvent is. UNSATURATED: contains less solute than the maximum it could hold at that temperature — adding more solute will dissolve. SATURATED: contains exactly the maximum amount; the rate of dissolution equals the rate of crystallisation, so any extra solid simply stays as undissolved excess in equilibrium with the solution. SUPERSATURATED: temporarily contains more dissolved solute than the saturation amount — produced by carefully cooling a hot saturated solution without disturbance. It is METASTABLE: the slightest disturbance — a seed crystal, a scratch on the glass, even a vibration — triggers sudden crystallisation, dumping the excess solute. CRYSTALLISATION is the reverse of dissolution and is widely used to purify solid substances: dissolve impure solid in hot solvent, filter, cool slowly → pure crystals form, impurities stay in the mother liquor.',
        keyPoints:[
          'Unsaturated → can still dissolve more solute.',
          'Saturated → at the limit; dissolution rate = crystallisation rate.',
          'Supersaturated → temporarily MORE dissolved than the limit (unstable).',
          'A seed crystal in supersaturated solution → instant crystallisation.',
          'Crystallisation purifies solids (impurities left in the liquid).',
        ],
        example:'Hand-warmer pads contain a supersaturated sodium-acetate solution. Click the metal disc → sends a tiny shock → instant crystallisation → releases heat (warm hands).' },

      { id:'c9-6-5', title:'Suspension and Colloid',                        animation:{ template:'solutions',        params:{ initialMode:'colloid' } },
        exp:'Mixtures are classified by particle size. TRUE SOLUTION: particles are atoms / molecules / small ions, < 1 nm. They cannot be filtered, do not settle, do not scatter light, and are uniformly transparent — e.g. salt water, sugar water, copper sulfate solution. SUSPENSION: particles > 1000 nm (1 µm). They DO settle out under gravity, can be filtered out with ordinary filter paper, are heterogeneous and often opaque — e.g. muddy water, chalk-water, paint-water mixtures. COLLOID (colloidal solution): particles 1 – 1000 nm. Too small to settle and pass through ordinary filter paper, but large enough to scatter light. The Tyndall Effect — a beam of light becomes visible as a streak when it passes through a colloid (e.g. fog, milk, smoke). Examples of colloids: milk (fat in water), fog (water in air), smoke (carbon in air), jelly (water in protein matrix), blood, mayonnaise.',
        formula:{
          raw:'Particle size:\n   true solution     <  1 nm\n   colloid          1 – 1000 nm\n   suspension       > 1000 nm\nTyndall test → only colloids/suspensions scatter the beam.',
          symbols:[
            ['nm', 'nanometre (10⁻⁹ m)'],
            ['Tyndall', 'visible scattering of a light beam by particles'],
          ],
        },
        keyPoints:[
          'True solution: particles < 1 nm — clear, no scatter.',
          'Colloid: 1–1000 nm — Tyndall positive (beam visible).',
          'Suspension: > 1000 nm — settles, filterable.',
          'Colloid examples: milk, fog, smoke, jelly, blood.',
          'Tyndall test distinguishes solutions from colloids.',
        ],
        example:'A car driving through fog has its headlights become visible beams (Tyndall in colloid). Drive through clean air at the same time — beam invisible (true gas solution). Same idea, two different mixture types.' },
    ]
  },
  {
    id:'chem9-ch7', title:'Electrochemistry', order:7,
    topics:[
      { id:'c9-7-1', title:'Electrolytes and Non-Electrolytes',            animation:{ template:'conductivity',     params:{} },
        exp:'Electrolytes are substances that conduct electricity when dissolved in water or when melted, because they release FREE IONS that can carry charge. STRONG electrolytes fully dissociate into ions and conduct strongly — common examples: all soluble ionic salts (NaCl, KCl), strong acids (HCl, H₂SO₄, HNO₃), strong bases (NaOH, KOH). WEAK electrolytes only partially dissociate (a few percent) so the bulb glows dimly — examples: weak acids like acetic acid (CH₃COOH), weak bases like ammonia solution (NH₄OH). NON-ELECTROLYTES dissolve without producing any ions and therefore do not conduct: glucose, sucrose, urea, ethanol. The key idea: conduction depends on the NUMBER OF FREE IONS, not on whether the original solute was ionic or covalent. Pure HCl gas is covalent, but it ionises completely in water, so HCl(aq) is a strong electrolyte.',
        keyPoints:[
          'Electrolyte = ions in solution → conducts electricity.',
          'Strong: 100 % dissociation (NaCl, HCl, NaOH).',
          'Weak: partial dissociation (CH₃COOH, NH₄OH).',
          'Non-electrolyte: no ions formed (glucose, alcohol, urea).',
          'Bulb brightness ∝ number of free ions.',
        ],
        example:'A simple test: hook a 9 V battery, two nails, and a bulb to a beaker. Pure water → no glow. Sugar water → no glow. Salt water → bright glow. Vinegar → faint glow. Same setup, different electrolytes.' },

      { id:'c9-7-2', title:'Electrolysis',                                  animation:{ template:'electrolysis',     params:{ variant:'water' } },
        exp:"Electrolysis is the chemical decomposition of an electrolyte by passing a direct electric current through it. The setup is called an electrolytic cell and has four parts: (1) Electrolyte — the molten salt or aqueous solution being decomposed. (2) Two electrodes dipped into it: the ANODE is connected to the + terminal of the battery and is therefore positive — anions (negative ions) are attracted to it and lose electrons (OXIDATION). (3) The CATHODE is connected to the − terminal and is therefore negative — cations (positive ions) are attracted to it and gain electrons (REDUCTION). (4) The external circuit: a battery or DC supply, wires, sometimes a switch. Electrons flow in the wire from the cathode of the cell out through the battery to the anode (in the wire), but inside the solution the charge is carried by ions. Industrial uses: electroplating (decorative chrome, gold), extracting reactive metals from molten salts (Al, Na), refining copper to high purity, manufacturing NaOH, Cl₂ and H₂ from brine.",
        formula:{
          raw:'Cathode (−)  :   cation⁺  +  n e⁻   →   metal  /  H₂  (REDUCTION)\nAnode   (+)  :   anion⁻               →   non-metal  +  n e⁻  (OXIDATION)',
          symbols:[
            ['Cathode',  'electrode connected to − terminal — gains electrons → reduction'],
            ['Anode',    'electrode connected to + terminal — loses electrons → oxidation'],
            ['Electrolyte', 'molten or aqueous compound that supplies the ions'],
            ['n', 'number of electrons transferred per ion'],
          ],
        },
        keyPoints:[
          'Electrolysis = decomposing an electrolyte by passing DC.',
          'Anode (+) → oxidation (anions lose electrons).',
          'Cathode (−) → reduction (cations gain electrons).',
          'Charge inside solution carried by ions; in wires by electrons.',
          'Used for plating, metal extraction, copper refining, chlor-alkali.',
        ],
        example:'Chrome bumpers and gold-plated jewellery are made by electrolysis: the object is the cathode in a solution of the desired metal\'s salt, and the metal coats it atom-by-atom.' },

      { id:'c9-7-3', title:'Electrolysis of Water',                         animation:{ template:'electrolysis',     params:{ variant:'water' } },
        exp:"Pure water by itself is an extremely poor conductor — its tiny ion concentration cannot sustain a useful current. Adding a few drops of dilute H₂SO₄ (or NaOH) supplies plenty of H⁺ (or OH⁻) ions and the reaction proceeds. At the CATHODE (−), hydrogen ions gain electrons and bubble off as hydrogen gas. At the ANODE (+), water molecules lose electrons and produce oxygen gas. The two reactions consume water and produce gases in a 2 : 1 volume ratio — twice as much H₂ as O₂. The Hofmann voltameter is the classic apparatus: two inverted graduated tubes catch the gases over the electrodes and let you SEE the 2 : 1 ratio. Tests: a glowing wooden splint relights in pure O₂ (a 'pop' / squeaky test); H₂ burns with a sharp 'pop' on contact with a flame. The overall equation 2 H₂O → 2 H₂ + O₂ proves that water is H₂O — a 1789 result of Lavoisier and Meusnier.",
        formula:{
          raw:'Cathode (−) :   4 H⁺  +  4 e⁻   →   2 H₂↑\nAnode   (+) :   2 H₂O           →   O₂↑  +  4 H⁺  +  4 e⁻\nNet         :   2 H₂O           →   2 H₂  +  O₂\nVolume ratio  H₂ : O₂  =  2 : 1',
          symbols:[
            ['H₂↑', 'hydrogen gas evolved at cathode (twice the volume)'],
            ['O₂↑', 'oxygen gas evolved at anode'],
            ['H₂SO₄ / NaOH', 'added in tiny amount to make water conduct'],
          ],
        },
        keyPoints:[
          'Pure water is a poor conductor → add dilute H₂SO₄ / NaOH.',
          'Cathode → H₂ (positive ions reduced).',
          'Anode → O₂ (water oxidised).',
          'Volume ratio H₂ : O₂ = 2 : 1.',
          'Proves water has the formula H₂O.',
        ],
        example:'The simplest school demonstration: dilute sulfuric acid + 9 V battery + two pencil leads as electrodes → bubbles of H₂ at the (−) lead and bubbles of O₂ at the (+) lead, in a clear 2:1 ratio.' },

      { id:'c9-7-4', title:'Electrolysis of Brine (NaCl Solution)',         animation:{ template:'electrolysis',     params:{ variant:'brine' } },
        exp:"Brine is concentrated sodium-chloride solution. Although the solution contains four ion species (Na⁺, Cl⁻, H⁺, OH⁻), the products at the electrodes are decided by the relative ease of discharge. At the CATHODE (−), H⁺ ions are reduced more easily than Na⁺ (Na is way too reactive), so HYDROGEN GAS is produced. At the ANODE (+), Cl⁻ ions are oxidised more easily than OH⁻ at high concentration, so CHLORINE GAS is produced. Once H⁺ has left the cathode region and Cl⁻ has left the anode region, the remaining ions in solution are Na⁺ and OH⁻ — i.e. sodium hydroxide. So the three products are: H₂ at cathode, Cl₂ at anode, NaOH in the cell. This is the chlor-alkali industry — one of the world's most important industrial processes. The hydrogen is used for ammonia (Haber process); the chlorine for bleach, disinfectants, hydrochloric acid and PVC plastic; the sodium hydroxide for paper, soap, detergents and processing aluminium ore.",
        formula:{
          raw:'Cathode (−) :   2 H⁺  +  2 e⁻   →   H₂↑\nAnode   (+) :   2 Cl⁻             →   Cl₂↑  +  2 e⁻\nLeft in cell :   Na⁺  +  OH⁻       =   NaOH (aq)',
          symbols:[
            ['H₂↑',     'hydrogen gas at cathode'],
            ['Cl₂↑',    'chlorine gas at anode'],
            ['NaOH',    'sodium hydroxide left in solution'],
          ],
        },
        keyPoints:[
          'Brine = concentrated NaCl(aq).',
          'Cathode → H₂ (not Na — Na too reactive).',
          'Anode → Cl₂ (not O₂, because Cl⁻ is in high conc.).',
          'Solution becomes NaOH.',
          'Industry: chlor-alkali — H₂, Cl₂, NaOH all valuable.',
        ],
        example:'The bleach under your sink (NaOCl solution) starts in a chlor-alkali cell: chlorine gas from this exact electrolysis is reacted with the NaOH from the same cell to make household bleach.' },

      { id:'c9-7-5', title:"Faraday's Laws of Electrolysis",                animation:{ template:'faraday',          params:{} },
        exp:"Michael Faraday quantified electrolysis with two simple laws. FIRST LAW: the mass m of any substance deposited or liberated at an electrode is directly proportional to the total quantity of electricity Q passed through the cell. m ∝ Q, where Q = I × t (current × time in seconds). The proportionality constant Z is the electrochemical equivalent of that substance: m = Z I t. SECOND LAW: when the same quantity of electricity is passed through different electrolytes connected in series, the masses deposited are proportional to their EQUIVALENT MASSES (M ÷ n). 1 FARADAY = 96 500 coulombs = the charge of one mole of electrons. So 1 F deposits 1 mole of any singly-charged ion (1 mol Ag = 108 g, 1 mol H = 1 g), 2 F deposits 1 mole of any doubly-charged ion (1 mol Cu²⁺ → ½ × 96 500 × 2 = 1 mol Cu = 63.5 g for 2 F), and so on.",
        formula:{
          raw:'m  =  Z × I × t        Q  =  I × t        1 F  =  96 500 C\nZ  =  M  /  ( n × F )       (electrochemical equivalent)',
          symbols:[
            ['m', 'mass deposited or liberated (g)'],
            ['Z', 'electrochemical equivalent (g per coulomb)'],
            ['I', 'current (amperes)'],
            ['t', 'time current flows (seconds)'],
            ['Q', 'total charge passed (coulombs)'],
            ['M', 'molar mass of the substance (g/mol)'],
            ['n', 'charge of the ion (e.g. n = 2 for Cu²⁺)'],
            ['F', "Faraday constant — 96 500 C per mole of electrons"],
          ],
        },
        keyPoints:[
          '1st Law: m ∝ Q  (= I × t).',
          '2nd Law: same Q → masses ∝ equivalent masses (M/n).',
          '1 Faraday = 96 500 C = 1 mole of electrons.',
          'Z = M / (n × F) — the electrochemical equivalent.',
          'Cu²⁺ + 2e⁻ → Cu: 2 F deposits 63.5 g Cu.',
        ],
        example:'A jeweller wants to gold-plate a ring. Au is Au³⁺ (n = 3, M = 197). To deposit 1 g, charge needed = (1 × 3 × 96 500) / 197 ≈ 1470 C. At 0.5 A that takes about 50 minutes — exactly the prediction Faraday\'s laws make.' },
    ]
  },
  {
    id:'chem9-ch8', title:'Chemical Reactivity', order:8,
    topics:[
      { id:'c9-8-1', title:'Oxidation and Reduction',                       animation:{ template:'redox',            params:{} },
        exp:'Modern definition: OXIDATION is the LOSS of electrons (or, equivalently, gain of oxygen / loss of hydrogen / increase in oxidation number). REDUCTION is the GAIN of electrons (gain of hydrogen / loss of oxygen / decrease in oxidation number). The two always happen TOGETHER — every reaction in which one species loses electrons must have another species gaining them. So we call the whole process a redox reaction. Mnemonic: OIL RIG — Oxidation Is Loss, Reduction Is Gain (of electrons). The species that gets oxidised is called the REDUCING AGENT (it donates electrons to the other species, reducing it). The species that gets reduced is the OXIDISING AGENT (it accepts electrons, oxidising the other species). Example: Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s). Iron loses 2 electrons (Fe⁰ → Fe²⁺) — it is oxidised; the iron is the reducing agent. Cu²⁺ gains 2 electrons (Cu²⁺ → Cu⁰) — it is reduced; Cu²⁺ is the oxidising agent.',
        formula:{
          raw:'Oxidation:   X       →   X⁺  +  e⁻        (lose electron)\nReduction:   Y  +  e⁻ →   Y⁻              (gain electron)\nMnemonic:    O I L     R I G',
          symbols:[
            ['X, Y', 'two species swapping electrons'],
            ['oxidising agent', 'gets reduced — accepts electrons'],
            ['reducing agent', 'gets oxidised — donates electrons'],
            ['ox. number', 'apparent charge on the atom (rises on oxidation)'],
          ],
        },
        keyPoints:[
          'OIL RIG — Oxidation Is Loss, Reduction Is Gain (of e⁻).',
          'Oxidation & reduction always occur TOGETHER (redox).',
          'Oxidising agent → gets reduced.',
          'Reducing agent → gets oxidised.',
          'Track oxidation number change to identify each.',
        ],
        example:'When iron rusts: Fe (oxidation number 0) loses electrons to oxygen (reduced) and becomes Fe³⁺ in Fe₂O₃. Iron is oxidised, oxygen is reduced — same logic as a battery, just slower.' },

      { id:'c9-8-2', title:'Synthesis (Combination) Reactions',             animation:{ template:'mg-combustion',    params:{} },
        exp:'In a synthesis (also called combination) reaction, two or more reactants come together to form a SINGLE new product: A + B → AB. Common varieties: (1) Element + Element → compound. 2 Mg + O₂ → 2 MgO (magnesium burns with a brilliant white flame to form white MgO ash — once used in flash photography). 2 H₂ + O₂ → 2 H₂O. N₂ + O₂ → 2 NO (in lightning strikes / car engines). (2) Element + Compound → bigger compound. SO₂ + ½ O₂ → SO₃ (Contact process). (3) Compound + Compound → bigger compound. CaO + H₂O → Ca(OH)₂ (slaking lime). N₂ + 3 H₂ → 2 NH₃ (Haber process for ammonia, 450 °C, ~ 200 atm, iron catalyst). Synthesis reactions are usually EXOTHERMIC — they release heat — and the product almost always has very different properties from the reactants.',
        formula:{
          raw:'A   +   B   →   AB        (two or more → one product)\n2 Mg  +  O₂   →   2 MgO\nN₂  +  3 H₂   →   2 NH₃     (Haber, 450 °C, Fe catalyst)',
          symbols:[
            ['A, B', 'reactants — elements or simpler compounds'],
            ['AB',   'single combined product'],
            ['Δ',    'usually exothermic (releases heat)'],
          ],
        },
        keyPoints:[
          'A + B → AB  (two or more reactants → one product).',
          'Almost always exothermic.',
          'Element + element: 2 Mg + O₂ → 2 MgO.',
          'Element + compound: SO₂ + ½ O₂ → SO₃.',
          'Compound + compound: N₂ + 3 H₂ → 2 NH₃ (Haber).',
        ],
        example:'A box of magnesium-ribbon flares used in photography burned in air to make MgO and a blinding flash of light — that\'s a textbook synthesis reaction every photographer once relied on.' },

      { id:'c9-8-3', title:'Decomposition Reactions',                       animation:{ template:'decomposition',    params:{ variant:'caco3' } },
        exp:'A decomposition reaction is the reverse of synthesis: ONE compound breaks down into two or more simpler products. Types: (1) THERMAL decomposition uses heat. CaCO₃ → CaO + CO₂↑ (limestone → quicklime — used to make cement); 2 HgO → 2 Hg + O₂↑ (red mercuric oxide turns into silvery mercury droplets and oxygen — Joseph Priestley\'s 1774 discovery of oxygen); 2 KClO₃ → 2 KCl + 3 O₂↑ (catalysed by MnO₂ in school labs). (2) ELECTROLYTIC decomposition uses electricity. 2 H₂O → 2 H₂ + O₂; molten Al₂O₃ → 2 Al + 1.5 O₂ (Hall–Héroult process for aluminium). (3) PHOTOCHEMICAL decomposition uses light. 2 AgCl → 2 Ag + Cl₂ — silver darkens on exposure to light, the basis of black-and-white photography. Decompositions are usually ENDOTHERMIC — energy must be put in to break the existing bonds.',
        formula:{
          raw:'AB   →   A   +   B        (one compound → two or more products)\nCaCO₃  →  CaO + CO₂↑      (Δ heat — thermal)\n2 H₂O  →  2 H₂ + O₂          (electrolytic)\n2 AgCl →  2 Ag + Cl₂         (photochemical)',
          symbols:[
            ['AB',  'starting compound'],
            ['Δ',   'heat applied (thermal decomposition)'],
            ['hν',  'light (photochemical decomposition)'],
            ['e⁻',  'electricity (electrolytic decomposition)'],
          ],
        },
        keyPoints:[
          'AB → A + B  (opposite of synthesis).',
          'Driver can be heat (Δ), electricity, or light (hν).',
          'CaCO₃ → CaO + CO₂↑ (limestone → quicklime).',
          '2 AgCl → 2 Ag + Cl₂ (photography — light-driven).',
          'Usually endothermic (energy IN).',
        ],
        example:'Cement manufacture: lorries deliver limestone to a kiln; the kiln roasts CaCO₃ at 900 °C → CaO (quicklime) + CO₂. The quicklime, mixed with clay, becomes the cement that builds your city.' },

      { id:'c9-8-4', title:'Displacement Reactions',                        animation:{ template:'redox',            params:{} },
        exp:"In a SINGLE-DISPLACEMENT (also called substitution) reaction, a more reactive element kicks a less reactive one out of its compound: A + BC → AC + B, where A must lie ABOVE B in the reactivity series. The reactivity series for common metals (most → least reactive): K, Na, Ca, Mg, Al, Zn, Fe, Ni, Sn, Pb, [H], Cu, Ag, Au. Iron sits above copper, so iron displaces copper from copper(II) sulfate: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s). The blue colour of Cu²⁺ fades; brown/red copper coats the iron. Zinc above hydrogen → zinc reacts with dilute acids to release H₂: Zn + 2 HCl → ZnCl₂ + H₂↑. Magnesium above hydrogen → reacts even with cold water (slowly): Mg + 2 H₂O → Mg(OH)₂ + H₂↑. Copper, below H, does NOT react with HCl. Silver and gold sit at the bottom of the series — they are unreactive — which is why they have been used for jewellery for thousands of years.",
        formula:{
          raw:'Single displacement:   A  +  BC   →   AC  +  B          (A more reactive than B)\nReactivity series:  K Na Ca Mg Al Zn Fe Ni Sn Pb [H] Cu Ag Au',
          symbols:[
            ['A', 'more reactive element (the one that displaces)'],
            ['B', 'less reactive element (gets displaced)'],
            ['BC', 'compound containing the less reactive element'],
          ],
        },
        keyPoints:[
          'A + BC → AC + B  (A must outrank B in reactivity).',
          'Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > [H] > Cu > Ag > Au.',
          'Fe + CuSO₄ → FeSO₄ + Cu  (blue → pale; copper deposits).',
          'Zn + 2 HCl → ZnCl₂ + H₂↑.',
          'Below hydrogen → no reaction with dilute HCl (Cu, Ag, Au).',
        ],
        example:'Drop an iron nail into blue copper-sulfate solution. Within minutes the nail is coated in a layer of red copper, and the solution turns pale-green (Fe²⁺). That is single displacement at work.' },

      { id:'c9-8-5', title:'Double Displacement and Neutralization',        animation:{ template:'precipitation',    params:{} },
        exp:"In a DOUBLE-DISPLACEMENT (or metathesis) reaction, two ionic compounds in solution exchange partners: AB + CD → AD + CB. The reaction proceeds only if at least one of the new combinations is removed from solution — by precipitation, by escaping as a gas, or by forming water. (1) PRECIPITATION: an insoluble product appears as a solid. AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ (white) + NaNO₃(aq); BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ (white, used to test for sulfate). (2) GAS evolution: Na₂CO₃ + 2 HCl → 2 NaCl + H₂O + CO₂↑. (3) NEUTRALISATION: an acid and a base produce a salt and water — the H⁺ from the acid combines with the OH⁻ from the base to form H₂O. NaOH + HCl → NaCl + H₂O. H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O. Neutralisation is exothermic — heat is released as the new H–O bonds form.",
        formula:{
          raw:'AB  +  CD   →   AD  +  CB    (ions swap partners)\nAgNO₃  +  NaCl  →  AgCl↓  +  NaNO₃    (white ppt)\nNaOH  +  HCl    →  NaCl  +  H₂O          (neutralisation)',
          symbols:[
            ['↓',  'insoluble precipitate that drops out of solution'],
            ['↑',  'gas escapes from solution'],
            ['neutralisation', 'acid + base → salt + water (exothermic)'],
          ],
        },
        keyPoints:[
          'AB + CD → AD + CB  (partners swap).',
          'Driven by formation of: precipitate, gas, OR water.',
          'Precipitation: AgNO₃ + NaCl → AgCl↓ + NaNO₃.',
          'Neutralisation: acid + base → salt + water (exothermic).',
          'Test for SO₄²⁻: add BaCl₂ → white BaSO₄ precipitate.',
        ],
        example:'Antacid tablets contain a base (Mg(OH)₂ or NaHCO₃) which neutralises stomach HCl: Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O. The instant heartburn relief is a double-displacement neutralisation in your stomach.' },

      { id:'c9-8-6', title:'Combustion Reactions',                          animation:{ template:'methane-combustion', params:{} },
        exp:"Combustion is the rapid reaction of a fuel with oxygen that gives off heat and light. The fuel can be hydrogen, a metal, or — most commonly — a hydrocarbon. COMPLETE COMBUSTION (excess O₂): hydrocarbon + O₂ → CO₂ + H₂O. CH₄ + 2 O₂ → CO₂ + 2 H₂O (natural gas, blue flame); C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (LPG / propane); 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O (octane, petrol). All hydrocarbons in excess oxygen produce ONLY carbon dioxide and water — that's why the only direct products of a perfectly tuned car engine are CO₂ and H₂O vapour. INCOMPLETE COMBUSTION (limited O₂): produces CO (carbon monoxide — colourless, odourless, lethal because it bonds to haemoglobin) and soot (unburnt C). This is what happens with badly-ventilated gas heaters and is why carbon-monoxide alarms exist. Combustion is strongly exothermic — that's the entire reason fuels are useful.",
        formula:{
          raw:'Complete:    fuel  +  excess O₂   →   CO₂  +  H₂O   +   heat\nIncomplete:  fuel  +  limited O₂  →   CO  (+ C soot)  +  H₂O\nCH₄  +  2 O₂   →   CO₂  +  2 H₂O',
          symbols:[
            ['CO₂', 'carbon dioxide — complete combustion product'],
            ['CO',  'carbon monoxide — incomplete-combustion product, TOXIC'],
            ['C',   'carbon (soot) — incomplete combustion'],
            ['ΔH < 0', 'highly exothermic'],
          ],
        },
        keyPoints:[
          'Combustion = fast reaction with O₂ + heat + light.',
          'Complete: CO₂ + H₂O only.',
          'Incomplete: CO (toxic) and soot.',
          'Highly exothermic — basis of fuel use.',
          'CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
        ],
        example:"A blue gas-stove flame = complete combustion (efficient, clean). A yellow / smoky flame = incomplete combustion (CO, soot — wastes fuel and is dangerous). Fixing the air supply on the burner switches between the two." },
    ]
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// PHYSICS 9TH CLASS
// ─────────────────────────────────────────────────────────────────────────────
const PHYS_CHAPTERS = [
  {
    id:'phys9-ch1', title:'Physical Quantities and Measurement', order:1,
    topics:[
      { id:'p9-1-1', title:'Base and Derived Quantities',                   hasAnim:false,
        exp:'Physical quantities are measurable properties. Base quantities: length (m), mass (kg), time (s), temperature (K), electric current (A), amount of substance (mol), luminous intensity (cd). Derived quantities are combinations: speed = distance/time (m/s), force = mass × acceleration (kg·m/s² = N), pressure = force/area (Pa). SI units are the international standard system used in science.' },
      { id:'p9-1-2', title:'Scientific Notation and Significant Figures',   hasAnim:false,
        exp:'Scientific notation: express numbers as M × 10ⁿ where 1 ≤ M < 10. Examples: 0.000345 = 3.45 × 10⁻⁴; 6,500,000 = 6.5 × 10⁶. Significant figures: all certain digits plus the first uncertain digit. Rules: all non-zero digits are significant; zeros between non-zeros are significant; trailing zeros after a decimal are significant. Measurements should be given with the correct number of significant figures to show precision.' },
      { id:'p9-1-3', title:'Vernier Caliper and Screw Gauge',               hasAnim:false,
        exp:'Vernier caliper: measures length to 0.1 mm (least count = 0.1 mm). Reading = main scale + (vernier scale coinciding division × least count). Screw gauge (micrometer): measures to 0.01 mm. Reading = main scale + thimble scale reading. Least count = pitch / number of circular divisions. Used to measure diameter of wire, thickness of metal sheet. Always check for zero error before measuring.' },
    ]
  },
  {
    id:'phys9-ch2', title:'Kinematics', order:2,
    topics:[
      { id:'p9-2-1', title:'Distance, Displacement, Speed and Velocity',    hasAnim:false,
        exp:'Distance: total path length (scalar). Displacement: shortest straight-line distance from start to end, with direction (vector). Speed = distance/time (scalar). Velocity = displacement/time (vector). Average speed = total distance / total time. Average velocity = total displacement / total time. A car going around a circular track at constant speed has changing velocity (direction changes) — it is accelerating.' },
      { id:'p9-2-2', title:'Equations of Motion',                            hasAnim:false,
        exp:'For uniform acceleration: v = u + at; s = ut + ½at²; v² = u² + 2as. Where: u = initial velocity (m/s), v = final velocity (m/s), a = acceleration (m/s²), t = time (s), s = displacement (m). Example: A car starts from rest (u=0) and accelerates at 3 m/s² for 5 s. Final velocity = 0 + 3×5 = 15 m/s. Distance = 0×5 + ½×3×25 = 37.5 m. These equations only apply when acceleration is constant.' },
      { id:'p9-2-3', title:'Graphs of Motion',                               hasAnim:false,
        exp:'Distance-time graph: slope = speed. Straight line = uniform speed. Horizontal line = rest. Curved line = changing speed. Velocity-time graph: slope = acceleration. Area under graph = displacement. Horizontal line = uniform velocity. Straight sloped line = uniform acceleration. Negative slope = deceleration. The area under a velocity-time graph between two times gives the distance traveled in that interval.' },
    ]
  },
  {
    id:'phys9-ch3', title:'Dynamics', order:3,
    topics:[
      { id:'p9-3-1', title:"Newton's First Law — Law of Inertia",           hasAnim:false,
        exp:"Newton's First Law: An object at rest remains at rest, and an object in motion continues in straight-line motion at constant speed, unless acted upon by a net external force. This property is called inertia — resistance to change in state of motion. Heavier objects have greater inertia. Examples: passengers lurch forward when a bus brakes; a tablecloth pulled quickly leaves objects behind; satellites orbit without thrust (no friction in space)." },
      { id:'p9-3-2', title:"Newton's Second Law — F = ma",                  hasAnim:false,
        exp:"Newton's Second Law: The net force on an object is equal to its mass times its acceleration. F = ma (force in Newtons, mass in kg, acceleration in m/s²). 1 Newton = force needed to accelerate 1 kg by 1 m/s². If force doubles, acceleration doubles. If mass doubles, acceleration halves. Example: Net force of 20 N on a 4 kg mass → acceleration = 20/4 = 5 m/s². This law explains why heavier objects require more force to accelerate." },
      { id:'p9-3-3', title:"Newton's Third Law — Action and Reaction",      hasAnim:false,
        exp:"Newton's Third Law: For every action force, there is an equal and opposite reaction force. Action and reaction always act on different objects. Examples: A rocket expels gas downward (action) — gas pushes rocket upward (reaction). Walking: foot pushes backward on ground (action) — ground pushes foot forward (reaction). Swimming: hands push water backward — water pushes swimmer forward. The forces are equal in magnitude and opposite in direction but do not cancel because they act on different bodies." },
      { id:'p9-3-4', title:'Friction and its Effects',                      hasAnim:false,
        exp:'Friction is the force that opposes relative motion between surfaces in contact. Static friction acts on a stationary object (prevents motion starting). Kinetic friction acts on a moving object (lower than static). Factors: nature of surfaces, normal force. Friction = μN where μ = coefficient of friction, N = normal force. Advantages: walking, brakes, writing. Disadvantages: energy loss, wear, heat production. Reduced by lubricants, rollers, smooth surfaces.' },
    ]
  },
  {
    id:'phys9-ch4', title:'Turning Effect of Forces', order:4,
    topics:[
      { id:'p9-4-1', title:'Torque and Moment of Force',                    hasAnim:false,
        exp:'Torque (moment of force) is the turning effect of a force about a pivot. Torque = Force × perpendicular distance from pivot. τ = F × d. Unit: N·m. A larger force or a longer lever arm increases torque. Opening a door: force near the hinge requires much more force than force at the edge. A wrench with a longer handle applies more torque. Torque is a vector — clockwise or anticlockwise.' },
      { id:'p9-4-2', title:'Principle of Moments',                          hasAnim:false,
        exp:"Principle of Moments (equilibrium condition): For a body in rotational equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any point. Clockwise moments = Anticlockwise moments. Example: A seesaw — child of 40 kg sits 2 m from pivot (anticlockwise moment = 40×10×2 = 800 N·m). Child of 50 kg must sit at 800/(50×10) = 1.6 m from pivot to balance. Used in levers, cranes, bridges." },
    ]
  },
  {
    id:'phys9-ch5', title:'Gravitation', order:5,
    topics:[
      { id:'p9-5-1', title:"Newton's Law of Gravitation",                   hasAnim:false,
        exp:"Newton's Law of Universal Gravitation: Every object attracts every other object with a force proportional to the product of their masses and inversely proportional to the square of the distance between them. F = Gm₁m₂/r². G = 6.67 × 10⁻¹¹ N·m²/kg² (universal gravitational constant). If distance doubles, force becomes 1/4. If mass doubles, force doubles. This law explains planetary orbits, tides, and why objects fall to Earth." },
      { id:'p9-5-2', title:'Gravitational Acceleration g',                  hasAnim:false,
        exp:'g = 9.8 m/s² at Earth\'s surface (approximately 10 m/s² for calculations). g varies: decreases with altitude (farther from Earth\'s center), slightly higher at poles (closer to center), lower on Moon (1.6 m/s²), lower on Mars. Weight W = mg (Newtons). Mass is constant everywhere; weight changes with g. A person with mass 60 kg weighs 600 N on Earth, 96 N on Moon. Free-falling objects accelerate at g (ignoring air resistance).' },
    ]
  },
  {
    id:'phys9-ch6', title:'Work, Energy and Power', order:6,
    topics:[
      { id:'p9-6-1', title:'Work Done by a Force',                          hasAnim:false,
        exp:'Work = Force × displacement in the direction of force. W = F·d·cosθ. Unit: Joule (J) = N·m. If force and displacement are in the same direction (θ=0°), W = Fd. If perpendicular (θ=90°), work = 0 (e.g., carrying a bag horizontally — the upward holding force does no work on horizontal motion). Negative work: force opposes displacement (friction on moving object). Work is a scalar quantity — it has no direction.' },
      { id:'p9-6-2', title:'Kinetic and Potential Energy',                  hasAnim:false,
        exp:'Kinetic energy: energy of motion. KE = ½mv². Doubling speed quadruples KE. Gravitational potential energy: energy stored due to height. PE = mgh. Law of Conservation of Energy: total mechanical energy (KE + PE) remains constant in absence of friction. A falling ball: PE converts to KE. At maximum height: all PE, no KE. At ground: all KE, no PE. Pendulum swings: energy oscillates between KE (at bottom) and PE (at top).' },
      { id:'p9-6-3', title:'Power and Efficiency',                          hasAnim:false,
        exp:'Power = rate of doing work. P = W/t = F×v. Unit: Watt (W) = J/s. 1 horsepower = 746 W. A 100 W bulb uses 100 J of energy every second. Efficiency = (useful energy output / total energy input) × 100%. No machine is 100% efficient — energy is always lost to friction and heat. A machine with 80% efficiency converts 80 J of every 100 J input into useful work; 20 J is wasted as heat.' },
    ]
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// BIOLOGY 9TH CLASS
// ─────────────────────────────────────────────────────────────────────────────
const BIO_CHAPTERS = [
  {
    id:'bio9-ch1', title:'Introduction to Biology', order:1,
    topics:[
      { id:'b9-1-1', title:'Definition and Branches of Biology',            hasAnim:false,
        exp:'Biology is the study of living things. Key branches: Zoology (animals), Botany (plants), Microbiology (microorganisms), Genetics (heredity), Ecology (organisms and environment), Physiology (functions of body), Anatomy (body structure), Biochemistry (chemistry in living things), Biotechnology (using organisms for useful products). Biology impacts medicine, agriculture, environmental science and biotechnology.' },
      { id:'b9-1-2', title:'Levels of Organization in Biology',             hasAnim:false,
        exp:'Life is organized at multiple levels (from smallest to largest): Atom → Molecule → Organelle → Cell → Tissue → Organ → Organ System → Organism → Population → Community → Ecosystem → Biosphere. Cell is the basic unit of life. Tissues are groups of similar cells. Organs are groups of tissues. Organ systems work together in organisms. Understanding these levels helps us study life systematically.' },
      { id:'b9-1-3', title:'Characteristics of Living Things',              hasAnim:false,
        exp:'All living things share these characteristics: 1. Cellular organization (made of one or more cells). 2. Metabolism (chemical reactions for energy). 3. Growth and development. 4. Response to stimuli (irritability). 5. Reproduction (producing offspring). 6. Homeostasis (maintaining stable internal conditions). 7. Nutrition (obtaining food/energy). 8. Excretion (removing waste). Viruses are considered borderline — they reproduce inside cells but lack metabolism on their own.' },
    ]
  },
  {
    id:'bio9-ch2', title:'Solving a Biological Problem', order:2,
    topics:[
      { id:'b9-2-1', title:'Biological Method and Hypothesis',              hasAnim:false,
        exp:'The biological (scientific) method: 1. Observation — notice a phenomenon. 2. Problem — state a question. 3. Hypothesis — educated guess (must be testable). 4. Deduction — if hypothesis is true, what would we expect? 5. Experiment — controlled test. 6. Results — data collection. 7. Conclusion — does data support hypothesis? A good hypothesis is falsifiable (can be proven wrong). A theory is a well-supported hypothesis; a law describes a consistent pattern.' },
      { id:'b9-2-2', title:'Data, Variables and Controlled Experiments',    hasAnim:false,
        exp:'A controlled experiment changes only one variable (independent variable) and measures its effect (dependent variable) while keeping all other factors constant (controlled variables). Control group: not given the treatment (for comparison). Experimental group: receives the treatment. Data: quantitative (numerical measurements), qualitative (descriptive). Reliability: results repeated consistently. Validity: the experiment measures what it claims to measure.' },
    ]
  },
  {
    id:'bio9-ch3', title:'Biodiversity', order:3,
    topics:[
      { id:'b9-3-1', title:'Classification of Living Things',               hasAnim:false,
        exp:'Taxonomy is the science of classifying organisms. Hierarchy (from broadest to most specific): Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species. Five Kingdoms: Monera (bacteria), Protista (amoeba), Fungi, Plantae, Animalia. Scientific names use binomial nomenclature (Genus species): Homo sapiens (human), Rosa rosa (rose). Carl Linnaeus developed the modern classification system in the 18th century.' },
      { id:'b9-3-2', title:'Viruses',                                       hasAnim:false,
        exp:'Viruses are non-cellular entities — they are not considered truly living. Structure: genetic material (DNA or RNA) surrounded by a protein coat (capsid). Some have an outer envelope. They can only reproduce inside a living host cell. Lytic cycle: virus injects DNA → host replicates viral DNA → new viruses burst out (lysis). Lysogenic cycle: viral DNA integrates into host DNA temporarily. Examples: influenza, HIV, polio, COVID-19. Antibiotics do not work against viruses.' },
      { id:'b9-3-3', title:'Bacteria and Fungi',                            hasAnim:false,
        exp:'Bacteria (Kingdom Monera): prokaryotic — no membrane-bound nucleus. Shapes: coccus (sphere), bacillus (rod), spirillum (spiral). Reproduce by binary fission. Beneficial: nitrogen fixation, decomposition, yoghurt, antibiotics. Harmful: typhoid, cholera, tuberculosis. Fungi (Kingdom Fungi): eukaryotic, heterotrophic, cell wall of chitin. Examples: mushrooms, moulds (Aspergillus), yeast. Useful: bread, beer, cheese, penicillin. Harmful: ringworm, athlete\'s foot, food spoilage.' },
    ]
  },
  {
    id:'bio9-ch4', title:'Cell — The Structural and Functional Unit', order:4,
    topics:[
      { id:'b9-4-1', title:'Cell Theory',                                    hasAnim:false,
        exp:'Cell Theory (Schleiden, Schwann, Virchow): 1. All living organisms are composed of one or more cells. 2. The cell is the basic structural and functional unit of life. 3. All cells arise from pre-existing cells. Robert Hooke (1665) first observed cells in cork. Anton van Leeuwenhoek saw living microorganisms. Prokaryotic cells (bacteria): no membrane-bound nucleus. Eukaryotic cells (plants, animals, fungi): have a nucleus and membrane-bound organelles.' },
      { id:'b9-4-2', title:'Animal Cell Structure',                          hasAnim:false,
        exp:'Animal cell organelles: Cell membrane (controls entry/exit). Nucleus (contains DNA, controls cell activities). Nucleolus (makes ribosomes). Mitochondria (ATP/energy production — powerhouse). Ribosome (protein synthesis). Endoplasmic Reticulum (rough ER: protein transport; smooth ER: lipid synthesis). Golgi apparatus (packages and ships proteins). Lysosome (digestion of waste — suicide bags). Centrosome (cell division). No cell wall, no chloroplasts, no large vacuole.' },
      { id:'b9-4-3', title:'Plant Cell Structure',                           hasAnim:false,
        exp:'Plant cell has all animal cell organelles PLUS: Cell wall (cellulose — provides rigidity and shape). Chloroplasts (contain chlorophyll — site of photosynthesis). Large central vacuole (water storage, maintains turgor pressure). Plastids (store food: amyloplasts store starch; chromoplasts store pigments). Plasmodesmata (channels through cell walls connecting adjacent cells). No centrioles. Cell wall and chloroplasts are the key differences from animal cells.' },
      { id:'b9-4-4', title:'Mitosis — Cell Division',                        hasAnim:false,
        exp:'Mitosis: cell division producing two identical daughter cells with the same chromosome number as the parent (used for growth and repair). Phases — Interphase (DNA replication), Prophase (chromosomes condense, nuclear membrane dissolves), Metaphase (chromosomes align at center), Anaphase (sister chromatids pulled to opposite poles), Telophase (nuclear membranes reform), Cytokinesis (cytoplasm divides). Outcome: 1 parent cell → 2 identical daughter cells.' },
    ]
  },
  {
    id:'bio9-ch5', title:'Tissues', order:5,
    topics:[
      { id:'b9-5-1', title:'Animal Tissues',                                hasAnim:false,
        exp:'Four types of animal tissues: 1. Epithelial tissue — covers body surfaces, lines organs; types: squamous (flat), cuboidal, columnar. 2. Connective tissue — supports and connects; types: bone, cartilage, blood, adipose tissue. Blood is liquid connective tissue. 3. Muscular tissue — contraction; types: skeletal (voluntary, striated), cardiac (involuntary, striated, heart), smooth (involuntary, walls of organs). 4. Nervous tissue — conducts impulses; made of neurons (nerve cells).' },
      { id:'b9-5-2', title:'Plant Tissues',                                 hasAnim:false,
        exp:'Plant tissues: Meristematic tissue (dividing cells for growth — apical meristem at tips, lateral meristem for girth). Permanent tissues: Simple (one cell type) — Parenchyma (photosynthesis, storage, packing), Collenchyma (flexible support), Sclerenchyma (dead, rigid support — fibres). Complex (several cell types) — Xylem (transports water upward — dead cells: vessels and tracheids), Phloem (transports food in both directions — living cells: sieve tubes and companion cells).' },
    ]
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// MATHEMATICS 9TH CLASS
// ─────────────────────────────────────────────────────────────────────────────
const MATH_CHAPTERS = [
  {
    id:'math9-ch1', title:'Matrices and Determinants', order:1,
    topics:[
      { id:'m9-1-1', title:'Introduction to Matrices',                      hasAnim:false,
        exp:'A matrix is a rectangular array of numbers arranged in rows and columns, enclosed in brackets. Order of matrix: m × n (m rows, n columns). Types: Row matrix (1 row), Column matrix (1 column), Square matrix (m = n), Null/Zero matrix (all zeros), Identity/Unit matrix (diagonal ones, rest zeros), Diagonal matrix, Symmetric matrix (A = Aᵀ). Matrices are used in solving simultaneous equations, transformations, and computer graphics.' },
      { id:'m9-1-2', title:'Matrix Operations',                              hasAnim:false,
        exp:'Addition/Subtraction: only possible if matrices have the same order. Add corresponding elements. Multiplication: A(m×n) × B(n×p) = C(m×p). Multiply row of A by column of B. Matrix multiplication is NOT commutative (AB ≠ BA in general). Transpose: interchange rows and columns — (Aᵀ)ᵢⱼ = Aⱼᵢ. Determinant of 2×2 matrix [a b; c d] = ad − bc. A matrix with determinant ≠ 0 is invertible (non-singular).' },
    ]
  },
  {
    id:'math9-ch2', title:'Real and Complex Numbers', order:2,
    topics:[
      { id:'m9-2-1', title:'Real Numbers and their Properties',              hasAnim:false,
        exp:'Real numbers include: Natural numbers (1,2,3...), Whole numbers (0,1,2...), Integers (...−2,−1,0,1,2...), Rational numbers (p/q form, q≠0, e.g. ½, 0.25), Irrational numbers (cannot be expressed as p/q, e.g. √2, π). Properties of real numbers: Closure, Commutative (a+b=b+a), Associative, Distributive (a(b+c)=ab+ac), Identity (0 for addition, 1 for multiplication), Inverse.' },
      { id:'m9-2-2', title:'Complex Numbers',                                hasAnim:false,
        exp:'A complex number has the form a + bi, where a = real part, b = imaginary part, i = √(−1). i² = −1, i³ = −i, i⁴ = 1. Operations: Addition: (a+bi) + (c+di) = (a+c) + (b+d)i. Multiplication: (a+bi)(c+di) = (ac−bd) + (ad+bc)i. Conjugate of (a+bi) is (a−bi). Modulus |z| = √(a²+b²). Complex numbers are used in electrical engineering and quantum physics. Every quadratic equation has complex roots if discriminant < 0.' },
    ]
  },
  {
    id:'math9-ch3', title:'Logarithms', order:3,
    topics:[
      { id:'m9-3-1', title:'Laws of Logarithms',                            hasAnim:false,
        exp:'Logarithm: if aˣ = N then logₐN = x. Common log: log₁₀ (written as log). Natural log: logₑ = ln. Laws: log(MN) = logM + logN. log(M/N) = logM − logN. log(Mⁿ) = n·logM. log(1) = 0. log(a) = 1. log(aⁿ) = n. Change of base: logₐb = logb/loga. Example: log(1000) = log(10³) = 3. log(0.01) = log(10⁻²) = −2. Characteristic (integer part) + Mantissa (decimal part) = complete logarithm. Used in pH, decibels, earthquake magnitude.' },
    ]
  },
  {
    id:'math9-ch4', title:'Algebraic Expressions and Formulas', order:4,
    topics:[
      { id:'m9-4-1', title:'Algebraic Identities',                          hasAnim:false,
        exp:'Key algebraic identities: (a+b)² = a² + 2ab + b². (a−b)² = a² − 2ab + b². (a+b)(a−b) = a² − b². (a+b)³ = a³ + 3a²b + 3ab² + b³. (a−b)³ = a³ − 3a²b + 3ab² − b³. a³ + b³ = (a+b)(a² − ab + b²). a³ − b³ = (a−b)(a² + ab + b²). These identities are used for quick multiplication, factorisation, and simplification. Example: (103)² = (100+3)² = 10000 + 600 + 9 = 10609.' },
      { id:'m9-4-2', title:'Factorization',                                 hasAnim:false,
        exp:'Factorization is expressing an expression as a product of its factors. Methods: 1. Common factor: 6x² + 4x = 2x(3x + 2). 2. Grouping: ax + ay + bx + by = a(x+y) + b(x+y) = (a+b)(x+y). 3. Difference of squares: x²−9 = (x+3)(x−3). 4. Perfect square trinomial: x²+6x+9 = (x+3)². 5. Quadratic trinomial: x²+5x+6 = (x+2)(x+3). 6. Sum/difference of cubes: x³+8 = (x+2)(x²−2x+4).' },
    ]
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// ASSEMBLE FULL CURRICULUM
// ─────────────────────────────────────────────────────────────────────────────
export const CURRICULUM = [
  { ...SUBJECTS[0], chapters: CHEM_CHAPTERS  },
  { ...SUBJECTS[1], chapters: PHYS_CHAPTERS  },
  { ...SUBJECTS[2], chapters: BIO_CHAPTERS   },
  { ...SUBJECTS[3], chapters: MATH_CHAPTERS  },
  {
    ...SUBJECTS[4], chapters:[
      { id:'eng9-ch1', title:'Reading and Comprehension', order:1,
        topics:[
          { id:'e9-1-1', title:'Comprehension Skills', hasAnim:false,
            exp:'Comprehension involves understanding a text at multiple levels. Literal comprehension: directly stated facts. Inferential comprehension: reading between the lines. Critical comprehension: evaluating the author\'s purpose and bias. Vocabulary in context: using surrounding words to determine meaning. Practice strategies: skim (fast overview), scan (find specific info), close reading (detailed analysis).' },
          { id:'e9-1-2', title:'Summary Writing', hasAnim:false,
            exp:'A summary condenses a text to its main ideas, removing details. Steps: 1. Read the full passage. 2. Identify the topic sentence of each paragraph. 3. Note key points only. 4. Write in your own words. 5. Approximately 1/3 of the original length. Do not include your opinion. Use reported speech if summarising a speech. Begin: "The passage/article states that..."' },
        ]
      },
      { id:'eng9-ch2', title:'Grammar Essentials', order:2,
        topics:[
          { id:'e9-2-1', title:'Parts of Speech', hasAnim:false,
            exp:'8 parts of speech: Noun (person, place, thing, idea — Pakistan, courage). Pronoun (replaces noun — he, she, they). Verb (action or state — run, is). Adjective (describes noun — tall, blue). Adverb (describes verb/adjective — quickly, very). Preposition (shows relationship — in, on, at). Conjunction (joins clauses — and, but, because). Interjection (expression of emotion — Oh!, Wow!). Every sentence needs at minimum a subject (noun/pronoun) and a predicate (verb).' },
        ]
      },
    ]
  },
  {
    ...SUBJECTS[5], chapters:[
      { id:'urdu9-ch1', title:'نثر (Prose)', order:1,
        topics:[
          { id:'u9-1-1', title:'اردو نثر کی اقسام', hasAnim:false,
            exp:'اردو نثر کی اہم اقسام: افسانہ (مختصر کہانی جس میں ایک واقعہ ہو)، ناول (طویل کہانی کئی کرداروں کے ساتھ)، انشائیہ (ذاتی خیالات کا اظہار)، مضمون (کسی موضوع کی تفصیل)، سوانح عمری (کسی کی زندگی کا حال)۔ اردو نثر کا آغاز فورٹ ولیم کالج کلکتہ سے ہوا۔ سر سید احمد خان نے اردو نثر کو جدید بنایا۔' },
        ]
      },
    ]
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────
export function getSubject(id)  { return CURRICULUM.find(s => s.id === id) }
export function getChapter(id)  { for (const s of CURRICULUM) { const c = s.chapters.find(c => c.id === id); if (c) return { ...c, subject: s } } return null }
export function getTopic(id)    { for (const s of CURRICULUM) { for (const c of s.chapters) { const t = c.topics.find(t => t.id === id); if (t) return { ...t, chapter: c, subject: s } } } return null }
