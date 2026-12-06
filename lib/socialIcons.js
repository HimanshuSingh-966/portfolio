import { FaGithub, FaLinkedinIn, FaMedium, FaInstagram, FaYoutube, FaTwitter, FaDribbble, FaBehance } from 'react-icons/fa'
import { FiLink } from 'react-icons/fi'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  medium: FaMedium,
  instagram: FaInstagram,
  youtube: FaYoutube,
  x: FaTwitter,
  twitter: FaTwitter,
  dribbble: FaDribbble,
  behance: FaBehance,
}

/**
 * Resolve a `profile.socials[].label` to an icon component.
 *
 * Matching is case- and punctuation-insensitive, and unknown labels fall back
 * to a generic link glyph rather than rendering nothing — a renamed social in
 * profile.json should never make a link silently disappear.
 */
export function socialIcon(label) {
  const key = String(label ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
  return ICONS[key] ?? FiLink
}
