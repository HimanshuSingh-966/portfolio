'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import profile from '@/data/profile.json'
import styles from '@/styles/sections/ScreenLoader.module.css'

export default function ScreenLoader({ onDismiss }) {
  const overlayRef = useRef(null)
  const topRef     = useRef(null)
  const bottomRef  = useRef(null)
  const lineRef    = useRef(null)
  const timerRef   = useRef(null)

  // Read through a ref so an inline `onDismiss={() => ...}` from the parent
  // cannot restart the split animation on an unrelated re-render. The sync
  // happens in an effect because writing a ref during render is not allowed —
  // the ref is only ever read from timeouts and GSAP callbacks, all of which
  // run after commit.
  const dismissRef = useRef(onDismiss)
  useEffect(() => {
    dismissRef.current = onDismiss
  }, [onDismiss])

  // The split layers used to be document.createElement'd and appended to
  // <body>. React now owns them, so an unmount mid-animation can no longer
  // leave three orphaned full-screen black divs covering the page.
  const [splitting, setSplitting] = useState(false)

  function handleStart() {
    if (splitting) return
    window.dispatchEvent(new CustomEvent('loader-dismissed'))
    setSplitting(true)
  }

  // Runs once the split layers exist in the DOM
  useEffect(() => {
    if (!splitting) return

    const overlay = overlayRef.current
    const top     = topRef.current
    const bottom  = bottomRef.current
    const line    = lineRef.current

    // Hide original overlay fast
    if (overlay) {
      gsap.set(overlay, { pointerEvents: 'none' })
      gsap.to(overlay, { opacity: 0, duration: 0.2, ease: 'power2.out' })
    }

    // Animate line
    gsap.fromTo(line,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.25, ease: 'power2.out' },
    )

    // Split animation
    gsap.to(top,    { y: '-100%', duration: 1, ease: 'expo.inOut', force3D: true })
    gsap.to(bottom, { y:  '100%', duration: 1, ease: 'expo.inOut', force3D: true })

    // Fade line away
    gsap.to(line, { opacity: 0, duration: 0.3, delay: 0.2 })

    timerRef.current = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('loader-animation-done'))
      // Unmounts this component, which removes the split layers with it
      dismissRef.current?.()
    }, 1000)

    return () => {
      // Without this, a route change mid-animation fired onDismiss() on an
      // unmounted component.
      clearTimeout(timerRef.current)
      gsap.killTweensOf([overlay, top, bottom, line].filter(Boolean))
    }
  }, [splitting])

  return (
    <>
      <div ref={overlayRef} className={styles.overlay}>
        <div className={styles.liquidBg} aria-hidden />

        <p className={styles.monogram}>
          {profile.name.full}
        </p>

        <button
          className={styles.startBtn}
          onClick={handleStart}
        >
          Start
        </button>
      </div>

      {/* Siblings of .overlay, not children: .overlay has a transform (which
          would become their containing block) and gets faded to opacity 0. */}
      {splitting && (
        <>
          <div ref={topRef}    className={styles.splitTop}    aria-hidden />
          <div ref={bottomRef} className={styles.splitBottom} aria-hidden />
          <div ref={lineRef}   className={styles.centerLine}  aria-hidden />
        </>
      )}
    </>
  )
}
