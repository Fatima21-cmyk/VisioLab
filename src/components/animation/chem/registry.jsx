// Registry mapping reactionId → animation component.
// Each topic-specific animation is its own self-contained module.

import ElectrolysisCell      from './ElectrolysisCell'
import ConductivityLab       from './ConductivityLab'
import NeutralizationLab     from './NeutralizationLab'
import PrecipitationLab      from './PrecipitationLab'
import RedoxLab              from './RedoxLab'
import GasLawLab             from './GasLawLab'
import BohrAtomLab           from './BohrAtomLab'
import IonicBondLab          from './IonicBondLab'
import CovalentBondLab       from './CovalentBondLab'
import MgCombustionLab       from './MgCombustionLab'
import MethaneCombustionLab  from './MethaneCombustionLab'
import DecompositionLab      from './DecompositionLab'
import DiffusionLab          from './DiffusionLab'

export const CHEM_ANIMATIONS = {
  // Chapter 2 — Atomic Structure
  bohr_atom:           BohrAtomLab,

  // Chapter 4 — Molecules / Bonding
  ionic_bond:          IonicBondLab,
  covalent_bond:       CovalentBondLab,

  // Chapter 5 — Physical States
  boyles_law:          props => <GasLawLab law="boyle"   {...props} />,
  charles_law:         props => <GasLawLab law="charles" {...props} />,
  diffusion_gases:     DiffusionLab,

  // Chapter 7 — Electrochemistry
  electrolytes:        ConductivityLab,
  electrolysis_water:  props => <ElectrolysisCell variant="water" {...props} />,
  electrolysis_nacl:   props => <ElectrolysisCell variant="brine" {...props} />,

  // Chapter 8 — Chemical Reactivity
  mg_combustion:       MgCombustionLab,
  caco3_decomp:        props => <DecompositionLab variant="caco3" {...props} />,
  hgo_decomp:          props => <DecompositionLab variant="hgo"   {...props} />,
  fe_cuso4:            RedoxLab,
  agno3_nacl:          PrecipitationLab,
  neutralization:      NeutralizationLab,
  ch4_combustion:      MethaneCombustionLab,
}

export function hasAnimation(reactionId) {
  return Boolean(CHEM_ANIMATIONS[reactionId])
}
