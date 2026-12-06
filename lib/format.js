/**
 * Two-digit index label ("01", "02", … "10", "11").
 *
 * Replaces the `0${n}` template literals that were scattered through the
 * sections — those silently produce "010" once a list reaches ten items.
 */
export function pad2(n) {
  return String(n).padStart(2, '0')
}
