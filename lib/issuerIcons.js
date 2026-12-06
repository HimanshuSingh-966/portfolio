import { FaMicrosoft, FaGoogle, FaAws, FaUniversity } from 'react-icons/fa'
import { FiAward } from 'react-icons/fi'

// Substring matched against the lowercased issuer, so compound issuers like
// "Google Cloud & HGS" or "IIT KGP, NPTEL" still resolve. Order matters: the
// first match wins.
const ISSUERS = [
  { match: 'microsoft', Icon: FaMicrosoft },
  { match: 'google',    Icon: FaGoogle },
  { match: 'aws',       Icon: FaAws },
  { match: 'amazon',    Icon: FaAws },
  { match: 'nptel',     Icon: FaUniversity },
  { match: 'iit',       Icon: FaUniversity },
]

/**
 * Resolve a `profile.certifications[].issuer` to an icon component.
 *
 * Mirrors `socialIcon()`: unknown issuers fall back to a generic award glyph
 * rather than rendering nothing, so adding a certification from a new issuer
 * never leaves a hole in the card.
 */
export function issuerIcon(issuer) {
  const key = String(issuer ?? '').toLowerCase()
  return ISSUERS.find(entry => key.includes(entry.match))?.Icon ?? FiAward
}
