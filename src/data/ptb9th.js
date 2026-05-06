// PTB 9th Class Curriculum Data — Punjab Board Pakistan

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
    id:'chem9-ch1', title:'Fundamentals of Chemistry', order:1,
    topics:[
      { id:'c9-1-1', title:'Definition and Branches of Chemistry',         hasAnim:false,
        exp:'Chemistry is the branch of science that deals with the composition, structure, properties and changes of matter. Its main branches are Physical Chemistry (energy changes in reactions), Organic Chemistry (carbon compounds), Inorganic Chemistry (non-carbon elements), Analytical Chemistry (identifying substances), and Biochemistry (chemistry of living things).' },
      { id:'c9-1-2', title:'Matter and its Types',                          hasAnim:false,
        exp:'Matter is anything that has mass and occupies space. It exists in three states — solid (fixed shape and volume), liquid (fixed volume, variable shape) and gas (variable shape and volume). Matter is classified as pure substances (elements and compounds) and mixtures (homogeneous and heterogeneous).' },
      { id:'c9-1-3', title:'Elements, Compounds and Mixtures',              hasAnim:false,
        exp:'An element is a pure substance that cannot be broken down into simpler substances by chemical means (e.g. Na, O₂, Fe). A compound is a pure substance formed by the chemical combination of two or more elements in a fixed ratio (e.g. H₂O, NaCl). A mixture contains two or more substances not chemically combined — they can be separated by physical means.' },
      { id:'c9-1-4', title:'Physical and Chemical Properties',              hasAnim:false,
        exp:'Physical properties can be observed without changing the identity of the substance — colour, density, melting point, boiling point, hardness. Chemical properties describe how a substance reacts with other substances — flammability, reactivity with acids, tendency to rust. Physical changes (melting, boiling) are reversible; chemical changes (burning, rusting) produce new substances.' },
      { id:'c9-1-5', title:'Relative Atomic Mass and Formula Mass',        hasAnim:false,
        exp:'Relative atomic mass (Ar) is the mass of one atom of an element compared to 1/12 the mass of one carbon-12 atom. Formula mass is the sum of relative atomic masses of all atoms in a formula. For H₂O: (2×1) + 16 = 18. For NaCl: 23 + 35.5 = 58.5. Molar mass in g/mol equals the formula mass numerically.' },
    ]
  },
  {
    id:'chem9-ch2', title:'Structure of Atoms', order:2,
    topics:[
      { id:'c9-2-1', title:"Dalton's Atomic Theory",                        hasAnim:false,
        exp:"John Dalton proposed (1808): All matter is made of tiny indivisible particles called atoms. Atoms of the same element are identical in mass and properties. Atoms of different elements differ in mass. Atoms combine in simple whole-number ratios to form compounds. Atoms cannot be created or destroyed in chemical reactions. Modern modifications: atoms are divisible (have sub-particles); isotopes exist." },
      { id:'c9-2-2', title:'Discovery of Electron — Cathode Rays',          hasAnim:false,
        exp:"J.J. Thomson (1897) passed electricity through a sealed glass tube at very low pressure. A beam of particles (cathode rays) traveled from the negative electrode (cathode) to positive electrode (anode). These rays were deflected by electric and magnetic fields — proving they were negatively charged. Thomson calculated the charge-to-mass ratio and identified these particles as electrons. Every atom contains electrons." },
      { id:'c9-2-3', title:"Rutherford's Nuclear Model",                    hasAnim:false,
        exp:"Ernest Rutherford (1911) fired alpha particles at a thin gold foil. Most passed straight through. A few were deflected at large angles. Very rarely, one bounced straight back. Conclusion: most of the atom is empty space; all positive charge and most mass are concentrated in a tiny dense nucleus; electrons orbit the nucleus. Limitation: could not explain why orbiting electrons don't spiral into the nucleus and emit radiation." },
      { id:'c9-2-4', title:"Bohr's Atomic Model",                           hasAnim:true, reactionId:'bohr_atom',
        exp:"Niels Bohr (1913) proposed that electrons orbit the nucleus in fixed circular paths called shells (energy levels). Electrons in a particular shell have a fixed energy. Electrons do not radiate energy while in a stable orbit. Electrons jump to a higher shell by absorbing energy and fall to a lower shell by emitting energy (as light). The formula for maximum electrons in a shell is 2n² (n = shell number)." },
      { id:'c9-2-5', title:'Electronic Configuration',                      hasAnim:false,
        exp:'Electrons are arranged in shells (K, L, M, N...) around the nucleus. Maximum electrons per shell: K=2, L=8, M=18 (up to 8 for 9th class elements). Examples — Na (11): 2,8,1. Cl (17): 2,8,7. Ca (20): 2,8,8,2. The outermost shell electrons are called valence electrons and determine chemical reactivity. Noble gases (He, Ne, Ar) have full outer shells and are unreactive.' },
    ]
  },
  {
    id:'chem9-ch3', title:'Periodic Table and Periodicity', order:3,
    topics:[
      { id:'c9-3-1', title:'History of the Periodic Table',                 hasAnim:false,
        exp:"Döbereiner (1829) grouped elements in triads. Newlands (1864) proposed the Law of Octaves. Mendeleev (1869) arranged 63 elements by increasing atomic mass and repeating properties — leaving gaps for undiscovered elements and predicting their properties. Moseley (1913) arranged elements by atomic number (modern periodic law). The modern periodic table has 118 elements in 7 periods and 18 groups." },
      { id:'c9-3-2', title:'Modern Periodic Law',                            hasAnim:false,
        exp:'Modern Periodic Law states: Properties of elements are a periodic function of their atomic numbers. As atomic number increases, properties repeat at regular intervals. Elements in the same group have the same number of valence electrons and similar chemical properties. Periods run horizontally (left to right), groups run vertically. Period number = number of electron shells. Group number = number of valence electrons (for main group elements).' },
      { id:'c9-3-3', title:'Periodic Trends — Atomic Radius',               hasAnim:false,
        exp:'Atomic radius is half the distance between the nuclei of two bonded atoms of the same element. Trend across a period (left to right): radius DECREASES — nuclear charge increases, pulling electrons closer. Trend down a group (top to bottom): radius INCREASES — new electron shells are added. Largest atoms are in Group 1, bottom of the table (e.g. Fr). Smallest atoms are top-right (e.g. F).' },
      { id:'c9-3-4', title:'Periodic Trends — Ionization Energy',           hasAnim:false,
        exp:'Ionization energy (IE) is the energy needed to remove one electron from a gaseous atom. Trend across a period: IE INCREASES left to right — nuclear charge increases, so electrons are held more tightly. Trend down a group: IE DECREASES — outer electrons are farther from nucleus and shielded by inner electrons. Noble gases have the highest IE (full shells). Alkali metals have the lowest IE.' },
      { id:'c9-3-5', title:'Periodic Trends — Electronegativity',           hasAnim:false,
        exp:'Electronegativity is the ability of an atom to attract shared electrons in a covalent bond. Pauling scale: F = 4.0 (highest), Cs = 0.7 (lowest). Trend across a period: electronegativity INCREASES — stronger nuclear pull on shared electrons. Trend down a group: electronegativity DECREASES — electrons farther from nucleus. Large electronegativity difference between atoms → ionic bond. Small difference → covalent bond.' },
    ]
  },
  {
    id:'chem9-ch4', title:'Structure of Molecules', order:4,
    topics:[
      { id:'c9-4-1', title:'Chemical Bond and Ionic Bond',                  hasAnim:true, reactionId:'ionic_bond',
        exp:'A chemical bond is the attractive force that holds atoms together. Ionic bond: formed by complete transfer of electrons from a metal to a non-metal. The atom losing electrons becomes a positive ion (cation); the atom gaining becomes a negative ion (anion). Example: Na (2,8,1) loses 1 electron → Na⁺; Cl (2,8,7) gains 1 electron → Cl⁻. Electrostatic attraction between Na⁺ and Cl⁻ forms NaCl. Ionic compounds have high melting points and conduct electricity when dissolved.' },
      { id:'c9-4-2', title:'Covalent Bond',                                 hasAnim:true, reactionId:'covalent_bond',
        exp:'Covalent bond: formed by sharing of electron pairs between non-metal atoms. Single bond = 1 shared pair (H–H, H–Cl). Double bond = 2 shared pairs (O=O, C=O). Triple bond = 3 shared pairs (N≡N). Examples: H₂O has 2 single bonds. CO₂ has 2 double bonds. N₂ has a triple bond. Covalent compounds have lower melting points than ionic compounds. They are generally poor conductors of electricity.' },
      { id:'c9-4-3', title:'Polar and Non-polar Covalent Bonds',            hasAnim:false,
        exp:'Non-polar covalent bond: electrons shared equally between atoms of the same element or similar electronegativity (H₂, O₂, N₂, Cl₂). Polar covalent bond: electrons shared unequally — more electronegative atom attracts shared electrons more (H₂O, HCl, NH₃). The more electronegative atom gets a partial negative charge (δ⁻), the other gets δ⁺. Water is polar because of its bent shape and the high electronegativity of oxygen.' },
      { id:'c9-4-4', title:'Coordinate Covalent Bond',                      hasAnim:false,
        exp:'A coordinate (dative) covalent bond is a special covalent bond where both shared electrons come from the same atom (the donor). The atom donating the pair must have a lone pair; the accepting atom must have an empty orbital. Examples: NH₄⁺ — NH₃ donates a lone pair to H⁺. H₃O⁺ — H₂O donates a lone pair to H⁺. AlCl₃ + Cl⁻ → AlCl₄⁻. Once formed, coordinate bonds are identical to ordinary covalent bonds.' },
      { id:'c9-4-5', title:'Metallic Bond',                                 hasAnim:false,
        exp:'Metallic bond holds metal atoms together. Metal atoms release their valence electrons into a "sea of electrons" — a delocalized cloud of free electrons surrounding positive metal ions (cations). The electrostatic attraction between cations and the electron sea is the metallic bond. This explains: high electrical conductivity (electrons flow freely), thermal conductivity, malleability and ductility (layers can slide), and metallic lustre.' },
    ]
  },
  {
    id:'chem9-ch5', title:'Physical States of Matter', order:5,
    topics:[
      { id:'c9-5-1', title:'Kinetic Molecular Theory',                      hasAnim:false,
        exp:'Kinetic Molecular Theory explains the behavior of gases: 1. Matter is made of tiny particles in constant, random motion. 2. Particles of a gas have negligible volume compared to the container. 3. Gas particles exert no attractive forces on each other. 4. Collisions between gas particles are perfectly elastic (no energy lost). 5. Average kinetic energy is directly proportional to absolute temperature (T in Kelvin). Higher temperature → faster particles.' },
      { id:'c9-5-2', title:"Boyle's Law",                                   hasAnim:true, reactionId:'boyles_law',
        exp:"Boyle's Law (1662): At constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure. P ∝ 1/V, or PV = constant, or P₁V₁ = P₂V₂. Example: If a gas has volume 4 L at 2 atm, and pressure increases to 8 atm, new volume = (2×4)/8 = 1 L. Graph: P vs V is a curve (hyperbola). P vs 1/V is a straight line through the origin." },
      { id:'c9-5-3', title:"Charles's Law",                                 hasAnim:true, reactionId:'charles_law',
        exp:"Charles's Law (1787): At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature (Kelvin). V ∝ T, or V/T = constant, or V₁/T₁ = V₂/T₂. Temperature must be in Kelvin (K = °C + 273). Example: Gas at 300 K has volume 3 L. At 600 K (same pressure), volume = 6 L. Absolute zero (0 K = −273°C) is the temperature at which gas volume theoretically becomes zero." },
      { id:'c9-5-4', title:'Properties of Liquids — Evaporation and Boiling', hasAnim:false,
        exp:'Evaporation occurs at the surface of a liquid below its boiling point. Fast-moving surface molecules escape as vapour. Rate increases with: higher temperature, larger surface area, lower humidity, wind. Evaporation causes cooling (endothermic). Boiling occurs throughout the liquid when vapour pressure equals atmospheric pressure. Boiling point depends on pressure — lower pressure → lower boiling point. Water boils at 100°C at 1 atm.' },
      { id:'c9-5-5', title:'Diffusion and Effusion of Gases',               hasAnim:true, reactionId:'diffusion_gases',
        exp:"Diffusion is the spontaneous mixing of two gases (or a gas into a space) due to random particle motion. Lighter molecules diffuse faster. Graham's Law: Rate ∝ 1/√(molar mass). Effusion is the escape of gas through a tiny hole. Examples: perfume spreading across a room; smell of food. NH₃ diffuses faster than HCl because molar mass of NH₃ = 17 < HCl = 36.5. When mixed, the white NH₄Cl ring forms closer to the HCl end." },
    ]
  },
  {
    id:'chem9-ch6', title:'Solutions', order:6,
    topics:[
      { id:'c9-6-1', title:'Solutions, Solute and Solvent',                 hasAnim:false,
        exp:'A solution is a homogeneous mixture of two or more substances. The solute is the substance that dissolves (present in smaller amount). The solvent is the substance that does the dissolving (present in larger amount). In salt water: salt = solute, water = solvent. Aqueous solutions use water as solvent. Non-aqueous solutions use other solvents (alcohol, acetone). Solutions can be solid-in-liquid, gas-in-liquid, liquid-in-liquid, or gas-in-gas.' },
      { id:'c9-6-2', title:'Concentration of Solutions',                    hasAnim:false,
        exp:'Concentration = amount of solute per volume or mass of solution. Key expressions: 1. % by mass = (mass of solute / mass of solution) × 100. 2. % by volume = (volume of solute / volume of solution) × 100. 3. Molarity (M) = moles of solute / litres of solution. 4. Molality (m) = moles of solute / kg of solvent. Example: 10% NaCl means 10 g NaCl in 100 g solution. 1 M NaOH means 40 g NaOH in 1 litre solution.' },
      { id:'c9-6-3', title:'Solubility and its Factors',                    hasAnim:false,
        exp:'Solubility is the maximum amount of solute (in grams) that dissolves in 100 g of solvent at a specific temperature to form a saturated solution. Factors affecting solubility: 1. Temperature — solubility of most solids increases with temperature; gases become less soluble in hot water. 2. Pressure — affects gas solubility only (Henry\'s Law). 3. Nature of solute and solvent — "like dissolves like" (polar dissolves polar; non-polar dissolves non-polar).' },
      { id:'c9-6-4', title:'Saturated, Unsaturated and Supersaturated',     hasAnim:false,
        exp:'Unsaturated solution: can dissolve more solute at that temperature. Saturated solution: cannot dissolve any more solute at that temperature — in equilibrium with undissolved solute. Supersaturated solution: contains more dissolved solute than a saturated solution — unstable; adding a seed crystal causes sudden crystallization. Crystallization is a method of purifying solid solutes from a solution by slow cooling.' },
      { id:'c9-6-5', title:'Suspension and Colloid',                        hasAnim:false,
        exp:'Suspension: heterogeneous mixture with large particles (>1000 nm) that settle on standing. Can be separated by filtration. Example: muddy water, chalk in water. Colloid (colloidal solution): particles are 1–1000 nm — too small to settle, too large to pass through semi-permeable membrane. Examples: milk, blood, fog, smoke, jelly. Tyndall Effect: light is scattered by colloidal particles (visible beam). True solution particles are too small to scatter light.' },
    ]
  },
  {
    id:'chem9-ch7', title:'Electrochemistry', order:7,
    topics:[
      { id:'c9-7-1', title:'Electrolytes and Non-Electrolytes',            hasAnim:true, reactionId:'electrolytes',
        exp:'Electrolytes are substances that conduct electricity in solution or when molten by releasing free ions. Strong electrolytes fully dissociate: NaCl, HCl, NaOH, H₂SO₄. Weak electrolytes partially dissociate: CH₃COOH, NH₄OH. Non-electrolytes do not conduct electricity — they dissolve without releasing ions: glucose, urea, alcohol. Conductivity depends on the number of free ions, not on the substance being ionic or covalent.' },
      { id:'c9-7-2', title:'Electrolysis',                                  hasAnim:false,
        exp:'Electrolysis is the decomposition of an electrolyte by passing electricity through it. Components: electrolyte (solution/molten), anode (positive electrode — connected to + terminal), cathode (negative electrode — connected to − terminal). At the cathode: positive ions (cations) gain electrons → reduction. At the anode: negative ions (anions) lose electrons → oxidation. Applications: electroplating, extraction of metals (Al), manufacture of NaOH, purification of copper.' },
      { id:'c9-7-3', title:'Electrolysis of Water',                         hasAnim:true, reactionId:'electrolysis_water',
        exp:'Pure water is a very poor conductor. A small amount of H₂SO₄ or NaOH is added to improve conductivity. Cathode (−): 4H⁺ + 4e⁻ → 2H₂↑ (hydrogen gas produced). Anode (+): 2H₂O → O₂↑ + 4H⁺ + 4e⁻ (oxygen gas produced). Net: 2H₂O → 2H₂ + O₂. Volume ratio H₂:O₂ = 2:1 (hydrogen is always double). Test: H₂ relights a glowing splint with a squeaky pop; O₂ relights a glowing splint. Electrolysis proves water is H₂O.' },
      { id:'c9-7-4', title:'Electrolysis of Brine (NaCl Solution)',         hasAnim:true, reactionId:'electrolysis_nacl',
        exp:'Brine is concentrated NaCl solution. Cathode (−): 2H⁺ + 2e⁻ → H₂↑. Anode (+): 2Cl⁻ → Cl₂↑ + 2e⁻. Remaining solution: NaOH(aq). Products: hydrogen gas (H₂), chlorine gas (Cl₂), sodium hydroxide (NaOH). Uses: H₂ → manufacture of ammonia; Cl₂ → bleach, PVC; NaOH → soap, paper. This is the chlor-alkali industry — one of the most important industrial processes.' },
      { id:'c9-7-5', title:"Faraday's Laws of Electrolysis",                hasAnim:false,
        exp:"Faraday's First Law: The mass of substance deposited or liberated at an electrode is directly proportional to the quantity of electricity passed. m ∝ Q, where Q = I × t (current × time in seconds). Faraday's Second Law: When the same quantity of electricity is passed through different electrolytes, the masses deposited are proportional to their equivalent masses. 1 Faraday (F) = 96500 coulombs = charge of 1 mole of electrons. Example: 1 mole of Cu (64 g) deposits when 2F is passed (Cu²⁺ + 2e⁻ → Cu)." },
    ]
  },
  {
    id:'chem9-ch8', title:'Chemical Reactivity', order:8,
    topics:[
      { id:'c9-8-1', title:'Oxidation and Reduction',                       hasAnim:false,
        exp:'Oxidation: loss of electrons / gain of oxygen / loss of hydrogen / increase in oxidation number. Reduction: gain of electrons / loss of oxygen / gain of hydrogen / decrease in oxidation number. OIL RIG — Oxidation Is Loss, Reduction Is Gain (of electrons). In every redox reaction, oxidation and reduction occur simultaneously. The oxidizing agent gets reduced; the reducing agent gets oxidized. Example: Fe + CuSO₄ → FeSO₄ + Cu. Fe is oxidized (0 → +2); Cu is reduced (+2 → 0).' },
      { id:'c9-8-2', title:'Synthesis (Combination) Reactions',             hasAnim:true, reactionId:'mg_combustion',
        exp:'In a synthesis reaction, two or more substances combine to form one new product: A + B → AB. Examples: 2Mg + O₂ → 2MgO (Magnesium burns with a bright white flame, forming white magnesium oxide ash). 2H₂ + O₂ → 2H₂O (Hydrogen burns to form water). N₂ + 3H₂ → 2NH₃ (Haber process for ammonia, 450°C, Fe catalyst). These reactions are generally exothermic. The products always have different properties from the reactants.' },
      { id:'c9-8-3', title:'Decomposition Reactions',                       hasAnim:true, reactionId:'caco3_decomp',
        exp:'In a decomposition reaction, one compound breaks down into two or more simpler products: AB → A + B. Types: Thermal decomposition (heat): CaCO₃ → CaO + CO₂↑ (limestone to quicklime), 2HgO → 2Hg + O₂↑ (red mercury oxide → silver drops + O₂). Electrolytic decomposition: 2H₂O → 2H₂ + O₂. Photochemical decomposition (light): 2AgCl → 2Ag + Cl₂ (used in photography). Decomposition is the reverse of synthesis.' },
      { id:'c9-8-4', title:'Displacement Reactions',                        hasAnim:true, reactionId:'fe_cuso4',
        exp:'Single displacement: one element displaces another from its compound. A + BC → AC + B (A must be more reactive than B). Reactivity series: K, Na, Ca, Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au. Examples: Fe + CuSO₄ → FeSO₄ + Cu (blue→colourless, copper deposits on iron). Zn + 2HCl → ZnCl₂ + H₂↑ (fizzing). Fe cannot displace Cu if Fe is below Cu in activity series — the reaction will not occur. Mg displaces H from water: Mg + 2H₂O → Mg(OH)₂ + H₂↑.' },
      { id:'c9-8-5', title:'Double Displacement and Neutralization',        hasAnim:true, reactionId:'agno3_nacl',
        exp:'Double displacement: two compounds exchange ions to form two new compounds: AB + CD → AD + CB. Precipitation reaction (one product is insoluble): AgNO₃ + NaCl → AgCl↓ + NaNO₃ (white precipitate). BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl (white precipitate used to test SO₄²⁻). Neutralization (acid + base → salt + water): NaOH + HCl → NaCl + H₂O. H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O. These reactions often release or absorb heat.' },
      { id:'c9-8-6', title:'Combustion Reactions',                          hasAnim:true, reactionId:'ch4_combustion',
        exp:'Combustion is a rapid reaction of a fuel with oxygen that produces heat and light. Complete combustion: fuel + excess O₂ → CO₂ + H₂O. CH₄ + 2O₂ → CO₂ + 2H₂O (natural gas). C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (LPG/propane). C₈H₁₈ + 25/2 O₂ → 8CO₂ + 9H₂O (petrol). Incomplete combustion (limited O₂): produces CO (carbon monoxide — toxic) and soot (C). All hydrocarbons burn in excess oxygen to produce only CO₂ and H₂O.' },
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
    id:'bio9-ch1', title:'The Science of Biology', order:1,
    topics:[
      { id:'b9-1-1', title:'Introduction to Biology and its Major Fields',  hasAnim:false,
        exp:'Biology is the scientific study of living organisms — their structure, function, growth, origin, evolution, and interactions with the environment. Major fields: Zoology (animals), Botany (plants), Microbiology (microorganisms), Genetics (heredity and variation), Ecology (organisms and environment), Physiology (life processes), Anatomy (internal structure), Morphology (external form), Histology (tissues), Cytology (cells), Molecular Biology (DNA/proteins), Biotechnology (applied use of organisms). Modern interdisciplinary fields include bioinformatics, biophysics and biochemistry.' },
      { id:'b9-1-2', title:'Levels of Biological Organization',             hasAnim:false,
        exp:'Life is organized hierarchically (smallest → largest): Subatomic particle → Atom → Molecule → Macromolecule → Organelle → Cell → Tissue → Organ → Organ system → Individual (organism) → Population → Community → Ecosystem → Biome → Biosphere. The cell is the basic structural and functional unit of life. Each level shows emergent properties — properties that arise from interactions at the lower level (e.g. heart pumping is a property of the organ, not of single cardiac cells).' },
      { id:'b9-1-3', title:'Biological Method — Solving a Scientific Problem', hasAnim:false,
        exp:'The biological method is a stepwise scientific approach: 1. Observation — notice a phenomenon. 2. Statement of the problem — frame a question. 3. Hypothesis — a tentative, testable explanation. 4. Deduction — predict what should be observed if the hypothesis is true. 5. Experiment — controlled test (independent, dependent, controlled variables; control vs experimental group). 6. Data collection (quantitative/qualitative). 7. Conclusion — does the data support the hypothesis? Repeated, consistent support of a hypothesis builds a theory; a law states a consistent natural pattern. Sir Ronald Ross used this method to prove that mosquitoes transmit malaria.' },
    ]
  },
  {
    id:'bio9-ch2', title:'Biodiversity', order:2,
    topics:[
      { id:'b9-2-1', title:'Classification and Binomial Nomenclature',      hasAnim:false,
        exp:'Taxonomy is the science of identifying, naming and classifying organisms. Taxonomic hierarchy (broadest → most specific): Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species. A species is a group of organisms that interbreed and produce fertile offspring. Carl Linnaeus introduced binomial nomenclature: each organism is given a two-part Latin name — Genus (capitalised) and species (lowercase), italicised or underlined. Examples: Homo sapiens (human), Mangifera indica (mango), Escherichia coli.' },
      { id:'b9-2-2', title:'Five Kingdom Classification System',            hasAnim:false,
        exp:'R. H. Whittaker (1969) proposed five kingdoms: 1. Monera — prokaryotic, unicellular (bacteria, cyanobacteria). 2. Protista — eukaryotic, mostly unicellular (Amoeba, Paramecium, algae). 3. Fungi — eukaryotic, heterotrophic, cell wall of chitin (mushrooms, yeast, mould). 4. Plantae — eukaryotic, multicellular, autotrophic, cell wall of cellulose. 5. Animalia — eukaryotic, multicellular, heterotrophic, no cell wall. Viruses are not placed in any kingdom because they are acellular and inert outside a host cell.' },
      { id:'b9-2-3', title:'Conservation of Biodiversity',                  hasAnim:false,
        exp:'Biodiversity is the variety of life — genetic, species and ecosystem diversity. Threats: habitat destruction, deforestation, pollution, climate change, over-hunting, introduction of exotic species. IUCN Red List categories: Extinct, Endangered, Vulnerable, Threatened, Least Concern. Endangered species in Pakistan: snow leopard, markhor, Indus river dolphin, marsh crocodile, houbara bustard, green turtle. Conservation strategies: in-situ (national parks, wildlife sanctuaries, biosphere reserves) and ex-situ (zoos, botanical gardens, seed banks).' },
    ]
  },
  {
    id:'bio9-ch3', title:'The Cell', order:3,
    topics:[
      { id:'b9-3-1', title:'Cell Theory and Discovery of Cells',            hasAnim:false,
        exp:'Robert Hooke (1665) coined the term "cell" while observing dead cork tissue. Anton van Leeuwenhoek (1674) was the first to see living microorganisms ("animalcules"). Cell Theory (Schleiden, Schwann, Virchow): 1. All living organisms are composed of one or more cells. 2. The cell is the basic structural and functional unit of life. 3. All cells arise from pre-existing cells (Omnis cellula e cellula — Virchow). Modern additions: cells contain hereditary information (DNA) passed during division; energy flow occurs within cells.' },
      { id:'b9-3-2', title:'Prokaryotic and Eukaryotic Cells',              hasAnim:false,
        exp:'Prokaryotic cells (bacteria, archaea): small (1–10 µm), no membrane-bound nucleus, single circular DNA in nucleoid, 70S ribosomes, no membrane-bound organelles, cell wall of peptidoglycan, may have flagella/pili. Eukaryotic cells (plants, animals, fungi, protists): larger (10–100 µm), true nucleus enclosed by nuclear envelope, linear DNA with histones, 80S ribosomes, membrane-bound organelles (mitochondria, ER, Golgi). Endosymbiotic theory: mitochondria and chloroplasts originated from engulfed prokaryotes.' },
      { id:'b9-3-3', title:'Structure and Function of Cell Organelles',     hasAnim:false,
        exp:'Cell membrane: phospholipid bilayer, controls entry/exit (fluid mosaic model). Nucleus: contains DNA, directs cell activities; nucleolus inside makes ribosomes. Mitochondria: site of aerobic respiration — produce ATP (powerhouse). Ribosomes: protein synthesis. Endoplasmic Reticulum — rough ER (with ribosomes, makes proteins), smooth ER (lipid synthesis, detoxification). Golgi apparatus: modifies, packages and ships proteins. Lysosomes: digestive enzymes ("suicide bags"). Plant-only: cell wall (cellulose), chloroplasts (photosynthesis), large central vacuole (turgor). Animal-only: centrioles (spindle formation).' },
    ]
  },
  {
    id:'bio9-ch4', title:'Cell Cycle', order:4,
    topics:[
      { id:'b9-4-1', title:'Phases of the Cell Cycle',                      hasAnim:false,
        exp:'The cell cycle is the sequence of events from the formation of a cell to its own division. Two main phases: 1. Interphase (90% of the cycle) — G₁ (cell growth, organelle duplication), S (DNA synthesis/replication), G₂ (preparation for division — proteins, microtubules). 2. M-phase — mitosis (nuclear division) followed by cytokinesis (cytoplasmic division). Checkpoints (G₁, G₂, M) verify DNA integrity before proceeding. Non-dividing cells (e.g. mature neurons) enter G₀ phase.' },
      { id:'b9-4-2', title:'Mitosis',                                       hasAnim:false,
        exp:'Mitosis produces two genetically identical diploid daughter cells. Phases: Prophase — chromosomes condense, nuclear envelope breaks down, spindle forms. Metaphase — chromosomes align at the equator (metaphase plate). Anaphase — sister chromatids separate and move to opposite poles. Telophase — nuclear envelopes reform, chromosomes decondense. Cytokinesis — cytoplasm divides (cleavage furrow in animals, cell plate in plants). Function: growth, repair of tissues, asexual reproduction. Outcome: 1 parent cell (2n) → 2 daughter cells (2n).' },
      { id:'b9-4-3', title:'Meiosis',                                       hasAnim:false,
        exp:'Meiosis is reductional division — produces four non-identical haploid (n) cells from one diploid (2n) parent. Two successive divisions: Meiosis I (reductional) — homologous chromosomes pair (synapsis), exchange segments (crossing over in Prophase I), then separate. Meiosis II (equational) — sister chromatids separate, similar to mitosis. Importance: produces gametes (sperm, egg, pollen) with half the chromosome number, restores diploid number at fertilisation, generates genetic variation through crossing over and independent assortment.' },
      { id:'b9-4-4', title:'Cancer, Apoptosis and Necrosis',                hasAnim:false,
        exp:'Apoptosis: programmed, controlled cell death — removes damaged or unneeded cells (e.g. webbing between fingers in embryo, worn-out cells). Cell shrinks, DNA fragments, body cleanly removed by phagocytes — no inflammation. Necrosis: uncontrolled cell death due to injury, toxins or oxygen deprivation — cell swells, bursts, causes inflammation. Cancer: uncontrolled cell division caused by mutations in genes regulating the cell cycle (proto-oncogenes, tumour-suppressor genes like p53). Tumours can be benign (localised) or malignant (invasive, metastasising). Causes: tobacco, radiation, viruses, carcinogens.' },
    ]
  },
  {
    id:'bio9-ch5', title:'Tissues, Organs, and Organ Systems', order:5,
    topics:[
      { id:'b9-5-1', title:'Animal Tissues',                                hasAnim:false,
        exp:'Four types: 1. Epithelial tissue — covers surfaces and lines cavities; types: squamous (flat — alveoli), cuboidal (kidney tubules), columnar (gut lining); functions: protection, absorption, secretion. 2. Connective tissue — binds and supports; types: bone, cartilage, blood (liquid CT), adipose (fat). 3. Muscular tissue — produces movement; skeletal (voluntary, striated), cardiac (involuntary, striated, heart), smooth (involuntary, gut/blood vessels). 4. Nervous tissue — composed of neurons; conducts electrical impulses; supported by glial cells.' },
      { id:'b9-5-2', title:'Plant Tissues',                                 hasAnim:false,
        exp:'Two main groups: 1. Meristematic tissue — actively dividing cells responsible for growth; apical meristem (tips, primary growth — length), lateral meristem/cambium (secondary growth — girth), intercalary meristem (at internodes, in grasses). 2. Permanent tissues — derived from meristems; Simple — Parenchyma (photosynthesis, storage), Collenchyma (flexible support — petioles), Sclerenchyma (dead, rigid — fibres in jute). Complex — Xylem (water and minerals upward; vessels and tracheids dead at maturity), Phloem (sugar transport in both directions; sieve tubes and companion cells, living).' },
      { id:'b9-5-3', title:'Organs and Organ Systems',                      hasAnim:false,
        exp:'An organ is made of two or more tissues working together for a specific function (e.g. heart contains muscular, connective, epithelial and nervous tissues). An organ system is a group of organs that cooperate. Major animal systems: digestive (mouth, stomach, intestines), respiratory (trachea, lungs), circulatory (heart, blood, vessels), nervous (brain, spinal cord, nerves), excretory (kidneys), skeletal, muscular, reproductive, endocrine. Plant organs: roots (anchorage, absorption), stem (support, transport), leaf (photosynthesis), flower (reproduction), fruit and seed.' },
      { id:'b9-5-4', title:'Stem Cells and Tissue Engineering',             hasAnim:false,
        exp:'Stem cells are unspecialised cells capable of self-renewal and differentiation into specialised cell types. Types: totipotent (can form any cell, including placenta — early zygote), pluripotent (can form any body cell — embryonic stem cells), multipotent (limited to a tissue family — bone marrow stem cells), unipotent (one type only). Tissue engineering combines stem cells with biocompatible scaffolds to grow tissues/organs in vitro. Applications: skin grafts for burn patients, bone marrow transplants, regeneration of cartilage, ongoing research on organs (heart, kidney). Ethical debate surrounds embryonic stem cells.' },
    ]
  },
  {
    id:'bio9-ch6', title:'Biomolecules', order:6,
    topics:[
      { id:'b9-6-1', title:'Importance and Types of Biomolecules',          hasAnim:false,
        exp:'Biomolecules are organic and inorganic compounds that make up living cells. Inorganic: water (60–70%), salts, gases. Organic (carbon-based) macromolecules: carbohydrates, proteins, lipids and nucleic acids. Macromolecules are polymers built from monomer units by condensation (dehydration synthesis — water released). They are broken down into monomers by hydrolysis (water added). Carbon\'s ability to form four covalent bonds and long chains makes the diversity of biomolecules possible.' },
      { id:'b9-6-2', title:'Carbohydrates',                                 hasAnim:false,
        exp:'General formula (CH₂O)ₙ. Functions: primary source of energy, structural material. Types: 1. Monosaccharides — single sugars: glucose, fructose, galactose (C₆H₁₂O₆). 2. Disaccharides — two monosaccharides joined: sucrose (glucose+fructose), lactose (glucose+galactose), maltose (glucose+glucose). 3. Polysaccharides — long chains: starch (energy storage in plants), glycogen (energy storage in animals — liver/muscle), cellulose (plant cell walls — structural), chitin (fungal walls, arthropod exoskeleton).' },
      { id:'b9-6-3', title:'Proteins',                                      hasAnim:false,
        exp:'Proteins are polymers of amino acids joined by peptide bonds. There are 20 standard amino acids. Levels of structure: Primary (amino acid sequence), Secondary (α-helix, β-pleated sheet — by hydrogen bonding), Tertiary (3-D folding — by R-group interactions), Quaternary (multiple polypeptide subunits, e.g. haemoglobin has 4). Functions: enzymes (catalysts), structural (collagen, keratin), transport (haemoglobin), hormones (insulin), antibodies (immunity), contraction (actin, myosin). Denaturation by heat or extreme pH destroys protein function.' },
      { id:'b9-6-4', title:'Lipids',                                        hasAnim:false,
        exp:'Lipids are non-polar, water-insoluble biomolecules. Types: 1. Fats and oils (triglycerides) — 1 glycerol + 3 fatty acids; saturated fats (no double bonds, solid — butter) vs unsaturated (one or more double bonds, liquid — vegetable oils). 2. Phospholipids — 1 glycerol + 2 fatty acids + phosphate group; main component of cell membranes (form a bilayer). 3. Steroids — four fused carbon rings; cholesterol (membrane fluidity), sex hormones (testosterone, oestrogen). 4. Waxes — protective coatings on leaves, feathers, skin. Functions: long-term energy storage (9 kcal/g), insulation, hormones, membranes.' },
      { id:'b9-6-5', title:'Nucleic Acids',                                 hasAnim:false,
        exp:'Nucleic acids are polymers of nucleotides. A nucleotide = pentose sugar + phosphate group + nitrogenous base. DNA (deoxyribonucleic acid): double helix, sugar = deoxyribose, bases = A, T, G, C; pairing A–T and G–C; carries hereditary information. RNA (ribonucleic acid): usually single-stranded, sugar = ribose, bases = A, U, G, C; types include mRNA (carries code), tRNA (brings amino acids), rRNA (in ribosomes). DNA structure was elucidated by Watson and Crick (1953) using Rosalind Franklin\'s X-ray data.' },
      { id:'b9-6-6', title:'Water and Conjugated Molecules',                hasAnim:false,
        exp:'Water (60–70% of cell mass) — universal biological solvent. Properties: polarity, hydrogen bonding, high specific heat capacity (temperature buffer), high heat of vaporisation (evaporative cooling), cohesion and adhesion (capillary action — sap rise), high density of liquid form vs ice (ice floats — protects aquatic life). Conjugated molecules combine two classes: glycoproteins (carbohydrate + protein — cell-surface markers, blood groups), glycolipids (carbohydrate + lipid — membrane recognition), lipoproteins (lipid + protein — cholesterol transport in blood: HDL "good", LDL "bad"), nucleoproteins (DNA + histone proteins → chromatin).' },
    ]
  },
  {
    id:'bio9-ch7', title:'Enzymes', order:7,
    topics:[
      { id:'b9-7-1', title:'Properties and Characteristics of Enzymes',     hasAnim:false,
        exp:'Enzymes are biological catalysts — almost all are globular proteins (a few are RNA — ribozymes). Properties: 1. Speed up reactions by lowering activation energy (10⁶ to 10¹² times). 2. Highly specific — each enzyme acts on one substrate or a class of substrates. 3. Not consumed — recovered unchanged after reaction. 4. Required in small quantities. 5. Activity is regulated. 6. Sensitive to temperature and pH. Most enzyme names end in –ase (lipase, amylase, protease) and reflect the substrate or the reaction.' },
      { id:'b9-7-2', title:'Mechanism of Enzyme Action',                    hasAnim:false,
        exp:'Reaction sequence: E + S ⇌ ES → E + P. Step 1: Substrate (S) binds to the active site of the enzyme (E), forming the enzyme–substrate complex (ES). Step 2: Bond strain or proximity orientation lowers the activation energy. Step 3: The substrate is converted to product (P), which is released. Step 4: The free enzyme is available for another reaction cycle. The active site is a small region, typically a 3-D pocket, formed by a few amino acids whose R-groups create complementary chemistry to the substrate.' },
      { id:'b9-7-3', title:'Lock-and-Key vs Induced-Fit Models',            hasAnim:false,
        exp:'Two models explaining substrate specificity: 1. Lock-and-Key model (Emil Fischer, 1894) — the active site has a rigid, predefined shape that exactly matches a specific substrate, like a key fitting a lock. Explains specificity but not the flexibility seen in real enzymes. 2. Induced-fit model (Daniel Koshland, 1958) — the active site is flexible. When a substrate approaches, it induces a conformational change in the enzyme so the active site moulds around the substrate. The induced-fit model is the currently accepted explanation; X-ray crystallography supports it.' },
      { id:'b9-7-4', title:'Factors Affecting Enzyme Activity',             hasAnim:false,
        exp:'1. Temperature — activity rises with temperature up to an optimum (~37 °C in humans); above it, the enzyme denatures (unfolds) and loses activity. 2. pH — each enzyme has an optimum pH (pepsin in stomach: pH 2; trypsin in small intestine: pH 8); extreme pH denatures the enzyme. 3. Substrate concentration — rate rises until all active sites are saturated, then plateaus (Vmax). 4. Enzyme concentration — rate increases linearly if substrate is in excess. 5. Inhibitors and activators — modify activity.' },
      { id:'b9-7-5', title:'Enzyme Inhibition, Cofactors and Coenzymes',    hasAnim:false,
        exp:'Inhibitors decrease enzyme activity. Competitive inhibitor — resembles substrate, binds to active site, blocks substrate binding (e.g. malonate competes with succinate for succinate dehydrogenase). Non-competitive inhibitor — binds to a different site (allosteric site), changes enzyme shape, lowers activity (e.g. cyanide on cytochrome oxidase). Cofactors are non-protein helpers required for activity: inorganic ions (Mg²⁺, Zn²⁺, Fe²⁺) or organic coenzymes (mostly derived from vitamins — NAD⁺ from niacin, FAD from B₂, coenzyme A from B₅). Many drugs and pesticides act as enzyme inhibitors.' },
    ]
  },
  {
    id:'bio9-ch8', title:'Bioenergetics', order:8,
    topics:[
      { id:'b9-8-1', title:'Energy and ATP — The Energy Currency of Cells', hasAnim:false,
        exp:'Bioenergetics is the study of energy transformations in living systems. ATP (adenosine triphosphate) is the universal energy currency of cells — adenine + ribose + 3 phosphate groups linked by high-energy bonds. Hydrolysis of the terminal phosphate releases ~7.3 kcal/mol: ATP + H₂O → ADP + Pᵢ + energy. The reverse reaction (ATP synthesis from ADP and Pᵢ) requires energy — supplied by photosynthesis or respiration. ATP couples energy-releasing (exergonic) reactions to energy-requiring (endergonic) ones such as muscle contraction, active transport and biosynthesis.' },
      { id:'b9-8-2', title:'Photosynthesis — Capturing Light Energy',       hasAnim:false,
        exp:'Photosynthesis is the process by which green plants, algae and some bacteria convert light energy into chemical energy stored in glucose. Overall equation: 6 CO₂ + 12 H₂O —(light, chlorophyll)→ C₆H₁₂O₆ + 6 O₂ + 6 H₂O. Site: chloroplast — light-dependent reactions occur in the thylakoid membranes (produce ATP, NADPH, O₂); light-independent reactions (Calvin cycle) occur in the stroma (CO₂ fixed into glucose). Importance: source of all food; releases atmospheric O₂; locks atmospheric carbon — basis of the carbon cycle.' },
      { id:'b9-8-3', title:'Cellular Respiration — Releasing Energy',       hasAnim:false,
        exp:'Cellular respiration breaks down glucose to release energy as ATP. Overall: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~38 ATP. Aerobic respiration (with O₂): three stages — Glycolysis (in cytoplasm, glucose → 2 pyruvate, net 2 ATP), Krebs Cycle (in mitochondrial matrix, full oxidation of pyruvate, releases CO₂, 2 ATP, NADH, FADH₂), Electron Transport Chain (inner mitochondrial membrane, ~34 ATP via oxidative phosphorylation; O₂ is the final electron acceptor, forming H₂O). Anaerobic respiration (no O₂): produces only 2 ATP — lactic acid fermentation (in muscles) or alcoholic fermentation (in yeast).' },
    ]
  },
  {
    id:'bio9-ch9', title:'Plant Physiology', order:9,
    topics:[
      { id:'b9-9-1', title:'Importance of Plants',                          hasAnim:false,
        exp:'Plants are autotrophs that capture solar energy through photosynthesis. They form the base of every food chain on land. Importance: 1. Source of food (cereals, vegetables, fruits). 2. Release oxygen and absorb CO₂ — maintain atmospheric balance. 3. Provide raw materials — wood, paper, cotton, jute, rubber, medicines, biofuels. 4. Habitat for wildlife. 5. Prevent soil erosion and regulate the water cycle. 6. Control climate by transpiration cooling and carbon sequestration.' },
      { id:'b9-9-2', title:'Mechanism of Photosynthesis',                   hasAnim:false,
        exp:'Photosynthesis has two stages. Light reactions (thylakoid membranes): chlorophyll absorbs light, photolysis of water releases O₂ and electrons (2 H₂O → 4 H⁺ + 4 e⁻ + O₂); electrons travel down the photosynthetic ETC, generating ATP (photophosphorylation) and NADPH. Dark reactions (Calvin cycle, stroma): CO₂ is fixed onto a 5-C sugar (RuBP) by the enzyme RuBisCO, forming a 6-C unstable compound that splits into two 3-PGA molecules; ATP and NADPH from the light reactions reduce 3-PGA to G3P; some G3P leaves to make glucose, the rest regenerates RuBP.' },
      { id:'b9-9-3', title:'Factors Affecting Photosynthesis',              hasAnim:false,
        exp:'Limiting factors (Blackman\'s law): 1. Light intensity — rate increases until light-saturation point. 2. CO₂ concentration — atmospheric CO₂ (~0.04%) is the most common limiting factor; rate increases up to ~0.1% CO₂. 3. Temperature — optimum 25–35 °C; enzymes denature above ~40 °C. 4. Water — chronic shortage closes stomata and limits CO₂ uptake. 5. Chlorophyll concentration — depends on Mg, N, light. 6. O₂ concentration — high levels inhibit RuBisCO (photorespiration). At any moment, the slowest factor sets the overall rate.' },
      { id:'b9-9-4', title:'Respiration in Plants',                         hasAnim:false,
        exp:'Like animals, plants respire continuously (day and night) to release energy from glucose. Plants have no specialised respiratory organs — gas exchange occurs through stomata (leaves), lenticels (stems) and root hairs. Aerobic respiration in mitochondria: glucose + O₂ → CO₂ + H₂O + ATP. During the day, photosynthesis produces more O₂ than respiration uses (net O₂ release). At night, only respiration occurs (net CO₂ release). Compensation point: light intensity at which photosynthesis = respiration (no net gas exchange).' },
      { id:'b9-9-5', title:'Opening and Closing of Stomata',                hasAnim:false,
        exp:'Stomata are tiny pores on the leaf epidermis (mostly on the lower surface), each bordered by two kidney-shaped guard cells. Function: gas exchange (CO₂ in, O₂ out) and transpiration (water vapour out). Mechanism (K⁺ ion theory): in light, guard cells actively pump K⁺ ions inward; water enters by osmosis; guard cells become turgid and bow apart — stoma opens. In darkness or water shortage, K⁺ leaves, water exits, guard cells become flaccid — stoma closes. Hormone abscisic acid (ABA) triggers closure during drought stress.' },
      { id:'b9-9-6', title:'Transpiration',                                 hasAnim:false,
        exp:'Transpiration is the loss of water vapour from the aerial parts of a plant — mainly through stomata (90%), and to a small extent through cuticle and lenticels. Significance: 1. Generates the transpiration pull that drives water up the xylem. 2. Cools the plant by evaporation. 3. Maintains turgor and helps mineral uptake from soil. Factors affecting rate: temperature (↑), light (opens stomata, ↑), wind (↑), humidity (↓), water availability in soil. Excessive transpiration on hot, windy days can cause wilting.' },
      { id:'b9-9-7', title:'Transport of Water — Ascent of Sap',            hasAnim:false,
        exp:'Water absorbed by root hairs travels upward through the xylem (vessels and tracheids) to all aerial parts — the ascent of sap. Mechanism (Cohesion–Tension theory, Dixon and Joly): 1. Transpiration from leaf mesophyll creates a water-potential gradient (tension/pull). 2. Water molecules are cohesive (H-bonded to each other) and adhesive (stick to xylem walls), forming a continuous unbroken column. 3. The tension at the top pulls the entire column upward. Supplementary forces: root pressure (osmotic push from roots, important at night) and capillary action.' },
      { id:'b9-9-8', title:'Translocation of Food (Phloem Transport)',      hasAnim:false,
        exp:'Translocation is the movement of dissolved organic food (chiefly sucrose) from sources (photosynthetic leaves or storage organs) to sinks (roots, fruits, growing tips). It occurs through the phloem — sieve tubes assisted by companion cells. Pressure-Flow Hypothesis (Münch): at the source, sugars are actively loaded into sieve tubes; water follows by osmosis, raising hydrostatic pressure. At the sink, sugars are unloaded; water leaves; pressure falls. The pressure gradient drives bulk flow of sap from source to sink. Unlike xylem, phloem transport is bidirectional and occurs only in living cells.' },
    ]
  },
  {
    id:'bio9-ch10', title:'Reproduction in Plants', order:10,
    topics:[
      { id:'b9-10-1', title:'Asexual Reproduction in Plants',               hasAnim:false,
        exp:'Asexual reproduction produces genetically identical offspring (clones) from a single parent — no gametes or fertilisation. Natural methods: 1. Vegetative propagation by stem (potato tubers, ginger rhizomes, sugarcane cuttings, strawberry runners), root (sweet potato, dahlia), leaf (Bryophyllum buds on leaf margins). 2. Spore formation (ferns, mosses, fungi). Artificial methods used in agriculture: cutting, layering, grafting, budding, micropropagation (tissue culture). Advantages: fast, identical to parent, preserves desirable traits. Disadvantage: no genetic variation — whole crop vulnerable to disease.' },
      { id:'b9-10-2', title:'Sexual Reproduction in Flowering Plants',     hasAnim:false,
        exp:'The flower is the reproductive organ of angiosperms. Parts: Calyx (sepals — protective), Corolla (petals — attract pollinators), Androecium (stamens, male — anther produces pollen on filament), Gynoecium/Pistil (female — stigma, style, ovary containing ovules). Pollen grains contain the male gametes; the ovule contains the egg cell. After fertilisation, the ovule develops into a seed and the ovary develops into a fruit. Sexual reproduction generates genetic variation — the raw material of evolution.' },
      { id:'b9-10-3', title:'Pollination, Fertilization and Seed Dispersal', hasAnim:false,
        exp:'Pollination — transfer of pollen from anther to stigma. Self-pollination (within the same flower or plant) vs cross-pollination (between flowers of different plants). Agents: wind (light, dry pollen — grasses), water (Vallisneria), insects (sticky, scented, colourful — bees, butterflies), birds, bats. Fertilisation: pollen tube grows down the style; double fertilisation (unique to angiosperms) — one sperm fuses with the egg → diploid zygote (embryo); the other fuses with the polar nuclei → triploid endosperm (food). Seed dispersal: by wind (dandelion, maple), water (coconut), animals (burrs cling, fruits eaten and excreted), explosive (pea pod). Ensures wide distribution and reduces competition.' },
    ]
  },
  {
    id:'bio9-ch11', title:'Biostatistics', order:11,
    topics:[
      { id:'b9-11-1', title:'Introduction to Biostatistics',                hasAnim:false,
        exp:'Biostatistics is the application of statistical methods to biological, medical and public-health data. It enables scientists to design experiments, summarise data, test hypotheses, and draw reliable conclusions despite biological variability. Population — the entire group of interest. Sample — a subset selected to represent the population. Variables — characteristics that can change between individuals (qualitative: blood group; quantitative: height — discrete or continuous). Applications: clinical trials, epidemiology (disease spread), genetics (Mendelian ratios), ecology (population estimation), agriculture (crop yield analysis).' },
      { id:'b9-11-2', title:'Measures of Central Tendency',                 hasAnim:false,
        exp:'Three measures summarise a data set with a single representative value. 1. Mean (arithmetic average) = sum of all values ÷ number of values. Sensitive to extreme values. 2. Median = middle value when data is arranged in order; if n is even, average of the two middle values. Not affected by outliers. 3. Mode = the most frequently occurring value(s); a data set can be unimodal, bimodal or have no mode. Example: data 4, 5, 5, 6, 10 — Mean = 6, Median = 5, Mode = 5. Choosing the appropriate measure depends on the distribution of the data.' },
      { id:'b9-11-3', title:'Data Representation and Probability',          hasAnim:false,
        exp:'Effective data presentation makes patterns visible. Common displays: frequency table (raw counts), bar chart (categorical data), histogram (continuous data — adjacent bars), pie chart (proportions of a whole), line graph (change over time), scatter plot (relationship between two variables). Range = highest − lowest value. Probability = (number of favourable outcomes) / (total possible outcomes); ranges from 0 (impossible) to 1 (certain). Example: a heterozygous monohybrid cross (Tt × Tt) gives a 3:1 phenotypic ratio — probability of a tall offspring = 3/4 = 0.75.' },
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
