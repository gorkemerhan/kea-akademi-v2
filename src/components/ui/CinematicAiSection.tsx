'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

interface CinematicAiSectionProps {
  isTr?: boolean
}

export default function CinematicAiSection({ isTr = true }: CinematicAiSectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  })

  // === TIMELINE ===
  // 0.0 -> 0.2: Fly in from sides
  // 0.2 -> 0.4: Hold in center (Vertical row)
  // 0.4 -> 0.7: Shrink, Rotate 90deg, Move Right, Stack Vertically
  // 0.7 -> 0.8: Text card fades in on Left
  // 0.8 -> 1.0: Hold final state

  // --- CARD 1 (Far Left -> Mid-Top Right) ---
  const c1_x = useTransform(scrollYProgress, [0, 0.25, 0.45, 0.75, 1], ["-60vw", "-25.5vw", "-25.5vw", "25vw", "25vw"])
  const c1_y = useTransform(scrollYProgress, [0.45, 0.75, 1], ["15vh", "-8vh", "-8vh"])
  const c1_rot = useTransform(scrollYProgress, [0.45, 0.75, 1], [0, 90, 90])
  const c1_scale = useTransform(scrollYProgress, [0.45, 0.75, 1], [1, 0.7, 0.7])

  // --- CARD 2 (Center Left -> Mid-Top Right) ---
  const c2_x = useTransform(scrollYProgress, [0, 0.25, 0.45, 0.75, 1], ["-60vw", "-8.5vw", "-8.5vw", "25vw", "25vw"])
  const c2_y = useTransform(scrollYProgress, [0.45, 0.75, 1], ["15vh", "8vh", "8vh"])
  const c2_rot = useTransform(scrollYProgress, [0.45, 0.75, 1], [0, 90, 90])
  const c2_scale = useTransform(scrollYProgress, [0.45, 0.75, 1], [1, 0.7, 0.7])

  // --- CARD 3 (Center Right -> Mid-Bottom Right) ---
  const c3_x = useTransform(scrollYProgress, [0, 0.25, 0.45, 0.75, 1], ["60vw", "8.5vw", "8.5vw", "25vw", "25vw"])
  const c3_y = useTransform(scrollYProgress, [0.45, 0.75, 1], ["15vh", "24vh", "24vh"])
  const c3_rot = useTransform(scrollYProgress, [0.45, 0.75, 1], [0, 90, 90])
  const c3_scale = useTransform(scrollYProgress, [0.45, 0.75, 1], [1, 0.7, 0.7])

  // --- CARD 4 (Far Right -> Bottom Right) ---
  const c4_x = useTransform(scrollYProgress, [0, 0.25, 0.45, 0.75, 1], ["60vw", "25.5vw", "25.5vw", "25vw", "25vw"])
  const c4_y = useTransform(scrollYProgress, [0.45, 0.75, 1], ["15vh", "40vh", "40vh"])
  const c4_rot = useTransform(scrollYProgress, [0.45, 0.75, 1], [0, 90, 90])
  const c4_scale = useTransform(scrollYProgress, [0.45, 0.75, 1], [1, 0.7, 0.7])

  // Helper arrays for mapping in JSX
  const cards = [
    { x: c1_x, y: c1_y, rot: c1_rot, scale: c1_scale },
    { x: c2_x, y: c2_y, rot: c2_rot, scale: c2_scale },
    { x: c3_x, y: c3_y, rot: c3_rot, scale: c3_scale },
    { x: c4_x, y: c4_y, rot: c4_rot, scale: c4_scale }
  ]

  // --- TEXT CARD (Slides in from Left, synced with images' final movement) ---
  const textX = useTransform(scrollYProgress, [0.45, 0.75, 1], ["-100vw", "0vw", "0vw"])

  return (
    <section ref={containerRef} className="relative z-40 bg-[var(--color-kea-light)] w-full h-[800vh]">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* Absolute Title that stays pinned at the top of the screen */}
        <div className="absolute top-32 md:top-40 left-0 w-full z-50 px-4 md:px-8 text-center pointer-events-none">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-[var(--color-kea-navy)] mb-4 md:mb-6 tracking-tight drop-shadow-sm">
            {isTr ? 'Yapay Zekâ Destekli Hata Analizi' : 'AI-Supported Defect Analysis'}
          </h2>
          <div className="w-16 md:w-24 h-1.5 bg-gradient-to-r from-[var(--color-kea-pink)] to-rose-500 mx-auto rounded-full shadow-sm" />
        </div>

        {/* Center Origin Container for Absolute Positioning */}
        <div className="relative w-full max-w-[1600px] h-full mx-auto flex items-center justify-center">
          
          {/* TEXT CARD (Slides in from Left, synced with images' final movement) */}
          <motion.div 
            style={{ x: textX }}
            className="absolute left-4 md:left-12 lg:left-[5vw] mt-24 md:mt-32 lg:mt-48 w-[90vw] md:w-[45vw] z-30"
          >
            <div className="bg-[var(--color-kea-navy)] rounded-[2rem] p-8 md:p-12 shadow-[0_0_40px_rgba(213,56,96,0.15)] border-l-[6px] border-l-[var(--color-kea-pink)] flex flex-col justify-center h-auto">
              <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed">
                {isTr 
                  ? 'KEA Model Fabrikası, kamera sistemleri ve yapay zekâ destekli analiz altyapısıyla çalışmaktadır. Kontrollü olarak oluşturulan kusurlar, görüntü işleme sistemleri tarafından tespit edilir ve kursiyerler tarafından analiz edilir.'
                  : 'KEA Model Factory operates with camera systems and an AI-supported analysis infrastructure. Controlled defects created are detected by image processing systems and analyzed by the trainees.'}
              </p>
            </div>
          </motion.div>

          {/* THE 4 IMAGE CARDS */}
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              style={{
                x: card.x,
                y: card.y,
                rotateZ: card.rot,
                scale: card.scale,
              }}
              // 12vw width, 55vh height ensures they are tall vertical cards initially, becoming wide/short when rotated
              className="absolute w-[16vw] md:w-[12vw] h-[45vh] md:h-[55vh] rounded-3xl overflow-hidden shadow-2xl origin-center will-change-transform z-20 border-2 border-white/20"
            >
              <Image 
                src={`/images/ai-defects/defect-${idx + 1}.png`}
                alt={`AI Defect ${idx + 1}`}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}
