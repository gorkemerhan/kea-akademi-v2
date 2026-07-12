'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { AlertTriangle, ArrowRight, Flame } from 'lucide-react'

interface ErrorSimulationSectionProps {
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

const FireParticles = () => {
  return (
    <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 w-8 h-8 rounded-full bg-gradient-to-t from-orange-500 to-yellow-300 blur-md opacity-80 mix-blend-screen"
          initial={{ 
            x: (Math.random() - 0.5) * 150, 
            y: 0, 
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0.8
          }}
          animate={{ 
            y: -100 - Math.random() * 100, 
            scale: 0,
            opacity: 0
          }}
          transition={{ 
            duration: 1.5 + Math.random(), 
            repeat: Infinity, 
            ease: "easeOut",
            delay: Math.random() * 2
          }}
        />
      ))}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 bg-orange-600/40 blur-2xl rounded-full" />
    </div>
  )
}

const FlowingArrows = () => {
  return (
    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[80%] h-24 flex items-center justify-between pointer-events-none">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="text-[var(--color-kea-orange)]/60"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 100, opacity: [0, 1, 1, 0] }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "linear",
            delay: i * 1
          }}
        >
          <ArrowRight size={48} strokeWidth={3} />
        </motion.div>
      ))}
    </div>
  )
}

export default function ErrorSimulationSection({ isTr }: ErrorSimulationSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Scene 1: Image & Effects
  const scene1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0])
  const scene1Scale = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0.8])
  const scene1Y = useTransform(scrollYProgress, [0, 0.3, 0.4], [0, 0, -50])

  // Scene 2: Texts
  const scene2Opacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 1])
  const scene2Y = useTransform(scrollYProgress, [0.35, 0.45], [50, 0])

  return (
    <section ref={containerRef} className="relative h-[350vh] bg-[var(--color-kea-navy)]">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center pt-24 md:pt-32 pb-12">
        
        {/* Fixed Title */}
        <div className="relative z-30 text-center px-4 mb-8">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 drop-shadow-lg">
            {isTr ? 'Kontrollü Hata Simülasyon Sistemi' : 'Controlled Error Simulation System'}
          </h2>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto" />
        </div>

        <div className="relative w-full h-full max-w-7xl mx-auto flex items-center justify-center px-4">
          
          {/* SCENE 1: Device Image with Effects */}
          <motion.div 
            style={{ opacity: scene1Opacity, scale: scene1Scale, y: scene1Y }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="relative w-full max-w-4xl aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black/50">
              <Image 
                src="/images/AnimasyonResmi.png" 
                alt="Kontrollü Hata Simülasyonu"
                fill
                className="object-contain"
              />
              <FireParticles />
              <FlowingArrows />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* SCENE 2: Text Content */}
          <motion.div 
            style={{ opacity: scene2Opacity, y: scene2Y }}
            className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8 pointer-events-auto overflow-y-auto pb-20"
          >
            <div className="w-full max-w-5xl bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
              
              <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed mb-12 text-center">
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
