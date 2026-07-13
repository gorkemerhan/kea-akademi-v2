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

  const [debugProgress, setDebugProgress] = useState(0)
  const [isVideoHidden, setIsVideoHidden] = useState(false)

  // Scrub Video (0 to 0.8) -> 0.8 * 500vh = 400vh video scroll length
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setDebugProgress(latest)
    
    // Explicitly hide video and show text after 0.8 (which gives exactly 100vh of reading margin in a 500vh container)
    if (latest >= 0.8) {
      if (!isVideoHidden) setIsVideoHidden(true)
    } else {
      if (isVideoHidden) setIsVideoHidden(false)
    }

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

  // Video Container Fading (Shrinks in the last 20vh of playback: 0.76 to 0.8, then explicitly hidden via state)
  const videoScale = useTransform(scrollYProgress, [0.76, 0.8, 1], [1, 0.8, 0.8])

  return (
    <section ref={containerRef} className="relative z-50 h-[500vh] bg-[var(--color-kea-navy)]">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center px-4 pb-4 pt-28 md:px-12 md:pb-12 md:pt-32 lg:px-16 lg:pb-16 lg:pt-36">
        
        {/* Fixed Title (Başından sonuna kadar) */}
        <div className="relative z-30 text-center px-4 mb-10 md:mb-20 shrink-0 w-full">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4 drop-shadow-lg">
            {isTr ? 'Kontrollü Hata Simülasyon Sistemi' : 'Controlled Error Simulation System'}
          </h2>
          <div className="w-16 md:w-24 h-1 bg-[var(--color-kea-orange)] mx-auto" />
        </div>

        <div className="relative w-full h-full max-w-[1600px] mx-auto flex items-center justify-center">
          
          {/* VIDEO LAYER */}
          <motion.div 
            style={{ 
              scale: videoScale,
              opacity: isVideoHidden ? 0 : 1,
              pointerEvents: isVideoHidden ? 'none' : 'auto'
            }}
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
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
              {/* Edge Vignette / Smooth Blending Overlay */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_30px_var(--color-kea-navy)] z-10" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,transparent_40%,var(--color-kea-navy)_110%)] z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/60 via-transparent to-transparent pointer-events-none z-10" />
              
              {/* Logo Overlay */}
              <div className="absolute bottom-0 right-10 md:bottom-0 md:right-14 w-14 md:w-20 z-10 opacity-60 hover:opacity-100 transition-opacity duration-500 pointer-events-auto drop-shadow-lg translate-y-1 md:translate-y-2">
                <img src="/images/stroke.png" alt="KEA Stroke Logo" className="w-full h-auto object-contain" />
              </div>
            </div>
          </motion.div>

          {/* TEXT LAYER */}
          <div 
            style={{ 
              opacity: isVideoHidden ? 1 : 0,
              pointerEvents: isVideoHidden ? 'auto' : 'none'
            }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 pt-2 md:pt-8 pb-2 transition-opacity duration-700 delay-100"
          >
            <div className="w-full max-w-5xl bg-[#001726] border-2 border-[#002b4a] rounded-[2.5rem] p-5 md:p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)] flex flex-col items-center">
              
              <p className="text-base md:text-lg text-white/95 font-medium leading-relaxed mb-6 md:mb-8 text-center max-w-4xl">
                {isTr 
                  ? 'KEA’nın yenilikçi eğitim altyapısında, üretim süreçlerine kontrollü ve güvenli şekilde hata senaryoları uygulanmaktadır. Amaç, katılımcıların gerçek üretim ortamlarında karşılaşabilecekleri problemleri yaşayarak öğrenmeleridir.'
                  : 'In KEA’s innovative training infrastructure, error scenarios are applied to production processes in a controlled and safe manner. The aim is for participants to learn by experiencing the problems they may encounter in real production environments.'}
              </p>

              <div className="w-full mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white text-center mb-4 md:mb-6">
                  {isTr ? 'Simüle Edilen Başlıca Hatalar' : 'Main Simulated Errors'}
                </h3>
                
                {/* 3 Satırlık Bullets Listesi (12 item / 4 Kolon = 3 Satır) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-3 gap-x-4">
                  {errors.map((error, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-kea-orange)] shrink-0" />
                      <span className="text-white/90 font-medium text-sm md:text-base leading-snug">{error}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full flex items-center justify-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-[var(--color-kea-orange)] shrink-0" />
                <span className="text-white/90 font-medium text-sm md:text-base leading-snug">
                  {isTr 
                    ? 'Her senaryo tek değişken prensibine göre oluşturulur. Böylece sebep–sonuç ilişkisi net şekilde gözlemlenebilir.'
                    : 'Each scenario is created according to the single variable principle. Thus, the cause-effect relationship can be clearly observed.'}
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
// Force HMR reload
