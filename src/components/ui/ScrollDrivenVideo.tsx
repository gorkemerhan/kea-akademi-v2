'use client'

import React, { useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'

interface ScrollDrivenVideoProps {
  src: string
  heightMultiplier?: number // How many viewports high the scrolling area should be
}

export default function ScrollDrivenVideo({ src, heightMultiplier = 3 }: ScrollDrivenVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [duration, setDuration] = useState(0)

  // Track scroll progress within the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Whenever scroll progress changes, update the video currentTime
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && duration > 0) {
      // Calculate the target time based on scroll progress (0 to 1)
      const targetTime = latest * duration
      // RequestAnimationFrame can make it slightly smoother in some browsers,
      // but direct assignment is usually the most responsive for scroll scrubbing
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = targetTime
        }
      })
    }
  })

  // Preload video metadata to get the duration
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
      videoRef.current.pause() // Ensure it doesn't play automatically
    }
  }

  return (
    <section 
      ref={containerRef} 
      className="relative w-full bg-[var(--color-kea-navy)]"
      style={{ height: `${heightMultiplier * 100}vh` }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center px-4 pb-4 pt-28 md:px-12 md:pb-12 md:pt-36 lg:px-16 lg:pb-16 lg:pt-40">
        <div className="w-full h-full flex items-center justify-center max-w-[1600px] mx-auto">
          <div 
            className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl bg-[var(--color-kea-navy)] flex-shrink-0"
            style={{
              maxWidth: 'min(100%, calc((100vh - 12rem) * 16 / 9))',
              maxHeight: 'min(100%, calc(100vw * 9 / 16))'
            }}
          >
            <video
              ref={videoRef}
              src={src}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={handleLoadedMetadata}
            />
            {/* Subtle overlay gradient to blend edges if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/30 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
