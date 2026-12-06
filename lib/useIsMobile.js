'use client'

import { useEffect, useState } from 'react'

export const MOBILE_QUERY = '(max-width: 767px)'

/**
 * Viewport-width match that stays in sync with resize / orientation changes.
 *
 * Returns `null` until measured on the client. Gate expensive desktop-only
 * subtrees on `isMobile === false` so they are not rendered during SSR or the
 * first client paint — rendering them optimistically downloads their dynamic
 * chunk on mobile only to unmount it a tick later.
 */
export function useIsMobile(query = MOBILE_QUERY) {
  const [isMobile, setIsMobile] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const apply = () => setIsMobile(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [query])

  return isMobile
}
