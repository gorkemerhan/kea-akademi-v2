'use client'

import React, { useRef, useState, useEffect } from 'react'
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

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoaded = () => {
      setDuration(video.duration)
      video.pause()
    }

    if (video.readyState >= 1) {
      handleLoaded()
    } else {
      video.addEventListener('loadedmetadata', handleLoaded)
      return () => video.removeEventListener('loadedmetadata', handleLoaded)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Scrub Video (0 to 0.6)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && duration > 0) {
      const progress = Math.min(latest / 0.6, 1)
      const targetTime = progress * duration
      
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = targetTime
        }
      })
    }
  })

  // Video Container Fading (0.6 to 0.7, and stays hidden)
  const videoOpacity = useTransform(scrollYProgress, [0.6, 0.7, 1], [1, 0, 0])
  const videoScale = useTransform(scrollYProgress, [0.6, 0.7, 1], [1, 0.8, 0.8])

  // Text Container Fading (0.7 to 0.8, and stays fully visible)
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1])
  const textY = useTransform(scrollYProgress, [0.7, 0.8, 1], [50, 0, 0])

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-[var(--color-kea-navy)]">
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
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/30 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* TEXT LAYER */}
          <motion.div 
            style={{ opacity: textOpacity, y: textY }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto z-20"
          >
            <div className="w-full max-w-5xl bg-[#001726] border-2 border-[#002b4a] rounded-[2.5rem] p-6 md:p-10 shadow-[0_0_80px_rgba(0,0,0,0.6)] flex flex-col items-center">
              
              <p className="text-base md:text-lg text-white/95 font-medium leading-relaxed mb-10 text-center max-w-4xl">
                {isTr 
                  ? 'KEA’nın yenilikçi eğitim altyapısında, üretim süreçlerine kontrollü ve güvenli şekilde hata senaryoları uygulanmaktadır. Amaç, katılımcıların gerçek üretim ortamlarında karşılaşabilecekleri problemleri yaşayarak öğrenmeleridir.'
                  : 'In KEA’s innovative training infrastructure, error scenarios are applied to production processes in a controlled and safe manner. The aim is for participants to learn by experiencing the problems they may encounter in real production environments.'}
              </p>

              <div className="w-full mb-10">
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white text-center mb-8">
                  {isTr ? 'Simüle Edilen Başlıca Hatalar' : 'Main Simulated Errors'}
                </h3>
                
                {/* 2 Satırlık Kompakt Liste (6 Kolonlu) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {errors.map((error, idx) => (
                    <div key={idx} className="bg-[#002236] rounded-lg p-3 flex items-center justify-center text-center border border-[#003855] hover:bg-[#00304a] transition-colors">
                      <span className="text-white font-medium text-xs leading-snug">{error}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full max-w-3xl bg-[var(--color-kea-orange)] border-2 border-[var(--color-kea-orange)] rounded-2xl p-6 text-center">
                <p className="text-base md:text-lg text-[#001726] font-bold">
                  {isTr 
                    ? 'Her senaryo tek değişken prensibine göre oluşturulur. Böylece sebep–sonuç ilişkisi net şekilde gözlemlenebilir.'
                    : 'Each scenario is created according to the single variable principle. Thus, the cause-effect relationship can be clearly observed.'}
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
