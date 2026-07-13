'use client'

import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

interface HybridSimulationSectionProps {
  isTr: boolean
}

const errors = [
  "Yağ Kontaminasyonu",
  "Pas ve Korozyon Başlangıcı",
  "Kimyasal Kalıntılar",
  "Durulama ve Su Lekesi Problemleri",
  "Toz ve Partikül Kontaminasyonu",
  "Mekanik Çarpma ve Hasarlar",
  "Topraklama Problemleri",
  "Faraday Kafesi Etkisi",
  "Geri İyonizasyon",
  "Venturi Dalgalanması ve Tükürme Hataları",
  "Düşük ve Aşırı Pişirme",
  "Fırın Atmosferi ve Nem Problemleri vb"
]

export default function HybridSimulationSection({ isTr }: HybridSimulationSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [duration, setDuration] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Scrub Video (0 to 0.8)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && duration > 0) {
      const progress = Math.min(latest / 0.8, 1)
      const targetTime = progress * duration
      
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = targetTime
        }
      })
    }
  })

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
      videoRef.current.pause()
    }
  }

  // Video Container Fading (0.8 to 1.0)
  const videoOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0])
  const videoScale = useTransform(scrollYProgress, [0.8, 1], [1, 0.8])

  return (
    <>
      <section ref={containerRef} className="relative h-[300vh] bg-[var(--color-kea-navy)]">
        <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center px-4 pb-4 pt-28 md:px-12 md:pb-12 md:pt-32 lg:px-16 lg:pb-16 lg:pt-36">
          
          {/* Fixed Title (Başından sonuna kadar) */}
          <div className="relative z-30 text-center px-4 mb-4 md:mb-8 shrink-0 w-full">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4 drop-shadow-lg">
              {isTr ? 'Kontrollü Hata Simülasyon Sistemi' : 'Controlled Error Simulation System'}
            </h2>
            <div className="w-16 md:w-24 h-1 bg-[var(--color-kea-orange)] mx-auto" />
          </div>

          <div className="relative w-full h-full max-w-[1600px] mx-auto flex items-center justify-center">
            
            {/* VIDEO LAYER */}
            <motion.div 
              style={{ opacity: videoOpacity, scale: videoScale }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div 
                className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl bg-[var(--color-kea-navy)] flex-shrink-0"
                style={{
                  maxWidth: 'min(100%, calc((100vh - 12rem) * 16 / 9))',
                  maxHeight: 'min(100%, calc(100vw * 9 / 16))'
                }}
              >
                <video
                  ref={videoRef}
                  src="/videos/cihaz-video.mp4"
                  className="absolute inset-0 w-full h-full object-cover"
                  muted
                  playsInline
                  preload="auto"
                  onLoadedMetadata={handleLoadedMetadata}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/30 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATIC TEXT SECTION */}
      <section className="relative bg-[var(--color-kea-navy)] py-16 md:py-24 px-4">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
          
          <p className="text-base md:text-lg text-white/90 font-light leading-relaxed mb-12 text-center max-w-4xl">
            {isTr 
              ? 'KEA’nın yenilikçi eğitim altyapısında, üretim süreçlerine kontrollü ve güvenli şekilde hata senaryoları uygulanmaktadır. Amaç, katılımcıların gerçek üretim ortamlarında karşılaşabilecekleri problemleri yaşayarak öğrenmeleridir.'
              : 'In KEA’s innovative training infrastructure, error scenarios are applied to production processes in a controlled and safe manner. The aim is for participants to learn by experiencing the problems they may encounter in real production environments.'}
          </p>

          <div className="w-full mb-12 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white text-center mb-8">
              {isTr ? 'Simüle Edilen Başlıca Hatalar' : 'Main Simulated Errors'}
            </h3>
            
            {/* Displaying errors as compact chips/columns to mimic "2 satır" density */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {errors.map((error, idx) => (
                <div key={idx} className="bg-white/10 rounded-lg p-3 flex items-center justify-center text-center border border-white/5">
                  <span className="text-white/80 font-medium text-xs leading-snug">{error}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-3xl bg-[var(--color-kea-orange)]/10 border border-[var(--color-kea-orange)]/30 rounded-2xl p-6 text-center">
            <p className="text-base md:text-lg text-white font-medium">
              {isTr 
                ? 'Her senaryo tek değişken prensibine göre oluşturulur. Böylece sebep–sonuç ilişkisi net şekilde gözlemlenebilir.'
                : 'Each scenario is created according to the single variable principle. Thus, the cause-effect relationship can be clearly observed.'}
            </p>
          </div>

        </div>
      </section>
    </>
  )
}
