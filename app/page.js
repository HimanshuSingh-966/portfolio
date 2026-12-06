'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import Navbar from '@/components/ui/Navbar'
import VideoIntro from '@/components/sections/VideoIntro'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import WorkExperienceSection from '@/components/sections/WorkExperienceSection'
import PublicationsFooterSection from '@/components/sections/PublicationsFooterSection'
import ScreenLoader from '@/components/sections/ScreenLoader'
import Cursor from '@/components/ui/Cursor'
import { TOTAL_STEPS as TOTAL, SCROLL_TO_STEP_EVENT } from '@/lib/sections'
import styles from '@/styles/Home.module.css'

export default function Home() {
  const mainRef = useRef(null)
  const idxRef = useRef(0)
  const busyRef = useRef(false)
  const tweenRef = useRef(null)
  const releaseRef = useRef(null)
  const loopOverlayRef = useRef(null)
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    document.documentElement.classList.add('home-scroll-locked')
    document.body.classList.add('home-scroll-locked')

    return () => {
      document.documentElement.classList.remove('home-scroll-locked')
      document.body.classList.remove('home-scroll-locked')
    }
  }, [])

  useEffect(() => {
    const el = mainRef.current
    if (!el) return

    // Fade to black → instant scrollTop jump → fade in
    // Used whenever we loop footer → first section
    function fadeLoop(targetScrollTop, targetIdx) {
      busyRef.current = true
      tweenRef.current?.kill()
      gsap.to(loopOverlayRef.current, {
        opacity: 1,
        duration: 0.55,
        ease: 'power2.in',
        onComplete: () => {
          el.scrollTop = targetScrollTop
          idxRef.current = targetIdx
          gsap.to(loopOverlayRef.current, {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: 0.05,
            onComplete: () => {
              releaseRef.current = setTimeout(() => { busyRef.current = false }, 300)
            },
          })
        },
      })
    }

    // Animate the scroller to a step without the wrap-around fade-cut.
    // Used by nav links and in-page CTAs, which should always travel forwards
    // or backwards rather than looping.
    function tweenTo(idx) {
      idx = Math.max(0, Math.min(TOTAL - 1, idx))
      if (idx === idxRef.current || busyRef.current) return

      idxRef.current = idx
      busyRef.current = true
      tweenRef.current?.kill()
      tweenRef.current = gsap.to(el, {
        scrollTop: idx * window.innerHeight,
        duration: 1.0,
        ease: 'power3.inOut',
        onComplete: () => { releaseRef.current = setTimeout(() => { busyRef.current = false }, 600) },
      })
    }

    function goTo(idx) {
      // Wrap-around
      if (idx >= TOTAL) idx = 0
      if (idx < 0) idx = TOTAL - 1

      if (idx === idxRef.current || busyRef.current) return

      // Footer → top: fade-cut instead of scrolling back through all sections
      if (idxRef.current === TOTAL - 1 && idx === 0) {
        fadeLoop(0, 0)
        return
      }

      // Top → footer: fade-cut instead of scrolling forward through all sections
      if (idxRef.current === 0 && idx === TOTAL - 1) {
        fadeLoop((TOTAL - 1) * window.innerHeight, TOTAL - 1)
        return
      }

      tweenTo(idx)
    }

    function onWheel(e) {
      e.preventDefault()
      if (busyRef.current) return
      goTo(idxRef.current + (e.deltaY > 0 ? 1 : -1))
    }

    let touchY = 0
    function onTouchStart(e) { touchY = e.touches[0].clientY }
    function onTouchEnd(e) {
      const dy = touchY - e.changedTouches[0].clientY
      if (Math.abs(dy) < 40 || busyRef.current) return
      goTo(idxRef.current + (dy > 0 ? 1 : -1))
    }

    function onScroll() {
      idxRef.current = Math.round(el.scrollTop / window.innerHeight)
    }

    // Footer video ends → same fade-cut loop back to top
    function onFooterLoop() {
      if (busyRef.current) return
      fadeLoop(0, 0)
    }

    // Single scroll channel for nav links and in-page CTAs. Nothing outside this
    // effect may touch scrollTop directly, or it races the tween and busy lock.
    function onScrollToStep(e) {
      const step = Number(e.detail?.step)
      if (Number.isInteger(step)) tweenTo(step)
    }

    const mq = window.matchMedia('(max-width: 767px)')

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', onScroll, { passive: true })

    let mTouchY = 0
    function onMobileTouchStart(e) { mTouchY = e.touches[0].clientY }
    function onMobileTouchEnd(e) {
      const dy = mTouchY - e.changedTouches[0].clientY
      if (Math.abs(dy) < 40 || busyRef.current) return
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8
      const atTop = el.scrollTop < 8
      if (dy > 0 && atBottom) fadeLoop(0, 0)
      if (dy < 0 && atTop) fadeLoop(el.scrollHeight - el.clientHeight, TOTAL - 1)
    }

    // Desktop snaps step-by-step; mobile scrolls natively and only handles the
    // wrap-around at either end. Swap handlers live so crossing the breakpoint
    // (resize, rotation) does not leave the wrong interaction model attached.
    function bindTouch(isMobile) {
      if (isMobile) {
        el.addEventListener('touchstart', onMobileTouchStart, { passive: true })
        el.addEventListener('touchend', onMobileTouchEnd, { passive: true })
      } else {
        el.addEventListener('touchstart', onTouchStart, { passive: true })
        el.addEventListener('touchend', onTouchEnd, { passive: true })
      }
    }

    function unbindTouch(isMobile) {
      if (isMobile) {
        el.removeEventListener('touchstart', onMobileTouchStart)
        el.removeEventListener('touchend', onMobileTouchEnd)
      } else {
        el.removeEventListener('touchstart', onTouchStart)
        el.removeEventListener('touchend', onTouchEnd)
      }
    }

    let boundMobile = mq.matches
    bindTouch(boundMobile)

    function onBreakpointChange() {
      if (mq.matches === boundMobile) return
      unbindTouch(boundMobile)
      boundMobile = mq.matches
      bindTouch(boundMobile)
    }

    mq.addEventListener('change', onBreakpointChange)
    window.addEventListener('footer-loop-back', onFooterLoop)
    window.addEventListener(SCROLL_TO_STEP_EVENT, onScrollToStep)

    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', onScroll)
      unbindTouch(boundMobile)
      mq.removeEventListener('change', onBreakpointChange)
      window.removeEventListener('footer-loop-back', onFooterLoop)
      window.removeEventListener(SCROLL_TO_STEP_EVENT, onScrollToStep)
      clearTimeout(releaseRef.current)
      tweenRef.current?.kill()
      gsap.killTweensOf(loopOverlayRef.current)
    }
  }, [])

  return (
    <>
      <Cursor />
      {showLoader && (
        <ScreenLoader onDismiss={() => setShowLoader(false)} />
      )}

      {/* Full-screen fade overlay for seamless footer → top loop */}
      <div ref={loopOverlayRef} className={styles.loopOverlay} />

      <Navbar />
      <main ref={mainRef} className={styles.scroller}>
        <div>
          <VideoIntro />
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <WorkExperienceSection />
          <PublicationsFooterSection />
        </div>
      </main>
    </>
  )
}
