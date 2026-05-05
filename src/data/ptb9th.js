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
