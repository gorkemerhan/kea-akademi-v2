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

  // Scrub Video (0 to 0.6)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && duration > 0) {
      // Map 0 -> 0.6 scroll progress to 0 -> duration
      const progress = Math.min(latest / 0.6, 1)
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

  // Video Container Fading (0.6 to 0.65)
  const videoOpacity = useTransform(scrollYProgress, [0.6, 0.65], [1, 0])
  const videoScale = useTransform(scrollYProgress, [0.6, 0.65], [1, 0.8])

  // Text Container Fading (0.65 to 0.75)
  const textOpacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1])
  const textY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0])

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
                onLoadedMetadata={handleLoadedMetadata}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/30 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* TEXT LAYER */}
          <motion.div 
            style={{ opacity: textOpacity, y: textY }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto py-4"
          >
            <div className="w-full max-w-5xl bg-[#001a2c] border border-white/10 rounded-[2.5rem] p-6 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] max-h-full overflow-y-auto">
              
              <p className="text-lg md:text-2xl text-white/90 font-light leading-relaxed mb-8 md:mb-12 text-center">
                {isTr 
                  ? 'KEA’nın yenilikçi eğitim altyapısında, üretim süreçlerine kontrollü ve güvenli şekilde hata senaryoları uygulanmaktadır. Amaç, katılımcıların gerçek üretim ortamlarında karşılaşabilecekleri problemleri yaşayarak öğrenmeleridir.'
                  : 'In KEA’s innovative training infrastructure, error scenarios are applied to production processes in a controlled and safe manner. The aim is for participants to learn by experiencing the problems they may encounter in real production environments.'}
              </p>

              <div className="mb-10">
                <div className="flex items-center justify-center gap-4 mb-8">
                  <AlertTriangle className="text-[var(--color-kea-orange)]" size={32} />
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white text-center">
                    {isTr ? 'Simüle Edilen Başlıca Hatalar' : 'Main Simulated Errors'}
                  </h3>
                  <AlertTriangle className="text-[var(--color-kea-orange)]" size={32} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {errors.map((error, idx) => (
                    <div key={idx} className="bg-white/10 rounded-xl p-4 flex items-center gap-3 border border-white/5 hover:bg-white/20 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-kea-orange)] shrink-0" />
                      <span className="text-white/80 font-medium text-sm md:text-base">{error}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--color-kea-orange)]/10 border border-[var(--color-kea-orange)]/30 rounded-2xl p-6 text-center">
                <p className="text-lg md:text-xl text-white font-medium">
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
