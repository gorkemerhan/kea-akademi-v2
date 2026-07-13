'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

interface AiDefectAnalysisSectionProps {
  isTr?: boolean
}

export default function AiDefectAnalysisSection({ isTr = true }: AiDefectAnalysisSectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // SLIDE 1: Title, Description, and Images (0 to 0.33)
  const slide1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.33], [0, 1, 1, 0])
  const slide1Y = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.33], [30, 0, 0, -30])
  
  // Images sliding in
  const imageLeftX = useTransform(scrollYProgress, [0.05, 0.15], [-100, 0])
  const imageRightX = useTransform(scrollYProgress, [0.05, 0.15], [100, 0])
  const imageOpacity = useTransform(scrollYProgress, [0.05, 0.15, 0.28, 0.33], [0, 1, 1, 0])

  // SLIDE 2: Eğitim Akışı (0.35 to 0.66)
  const slide2Opacity = useTransform(scrollYProgress, [0.35, 0.4, 0.6, 0.66], [0, 1, 1, 0])
  const slide2Y = useTransform(scrollYProgress, [0.35, 0.4, 0.6, 0.66], [30, 0, 0, -30])

  // SLIDE 3: Sonuç (0.68 to 1.0)
  const slide3Opacity = useTransform(scrollYProgress, [0.68, 0.73, 0.95, 1], [0, 1, 1, 0])
  const slide3Y = useTransform(scrollYProgress, [0.68, 0.73, 0.95, 1], [30, 0, 0, -30])

  const flowSteps = [
    isTr ? 'Normal üretim gerçekleştirilir.' : 'Normal production is carried out.',
    isTr ? 'Eğitmen kontrollü bir hata senaryosu seçer.' : 'The trainer selects a controlled error scenario.',
    isTr ? 'Sistem ilgili hatayı üretir.' : 'The system produces the relevant error.',
    isTr ? 'Kursiyer yüzey kusurunu analiz eder.' : 'The trainee analyzes the surface defect.',
    isTr ? 'Laboratuvar testleri uygulanır.' : 'Laboratory tests are applied.',
    isTr ? 'Kök neden belirlenir.' : 'The root cause is determined.',
    isTr ? 'Düzeltici aksiyon geliştirilir.' : 'Corrective action is developed.',
    isTr ? 'Doğrulama üretimi gerçekleştirilir.' : 'Verification production is carried out.'
  ]

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[var(--color-kea-navy)]">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center px-4 md:px-12 lg:px-16">
        
        {/* SLIDE 1 */}
        <motion.div 
          style={{ opacity: slide1Opacity, y: slide1Y }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto z-10 p-4"
        >
          <div className="w-full max-w-6xl text-center flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 drop-shadow-lg">
              {isTr ? 'Yapay Zekâ Destekli Hata Analizi' : 'AI-Supported Defect Analysis'}
            </h2>
            <div className="w-16 md:w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-8" />
            
            <p className="text-base md:text-xl text-white/90 font-medium leading-relaxed mb-12 max-w-4xl">
              {isTr 
                ? 'KEA Model Fabrikası, kamera sistemleri ve yapay zekâ destekli analiz altyapısıyla çalışmaktadır. Kontrollü olarak oluşturulan kusurlar, görüntü işleme sistemleri tarafından tespit edilir ve kursiyerler tarafından analiz edilir.'
                : 'KEA Model Factory operates with camera systems and an AI-supported analysis infrastructure. Controlled defects created are detected by image processing systems and analyzed by the trainees.'}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {[1, 2, 3, 4].map((num, idx) => (
                <motion.div
                  key={num}
                  style={{ 
                    x: idx < 2 ? imageLeftX : imageRightX,
                    opacity: imageOpacity
                  }}
                  className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/40"
                >
                  <Image 
                    src={`/images/ai-defects/defect-${num}.png`}
                    alt={`Defect ${num}`}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* SLIDE 2: Eğitim Akışı */}
        <motion.div 
          style={{ opacity: slide2Opacity, y: slide2Y }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 p-4"
        >
          <div className="w-full max-w-4xl bg-[#001726] border-2 border-[#002b4a] rounded-[2.5rem] p-8 md:p-12 shadow-[0_0_80px_rgba(0,0,0,0.6)] flex flex-col items-center">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-white text-center mb-8">
              {isTr ? 'Eğitim Akışı' : 'Training Flow'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 w-full">
              {flowSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#002236] border border-[var(--color-kea-orange)]/50 text-[var(--color-kea-orange)] flex items-center justify-center font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span className="text-white/90 font-medium text-sm md:text-base leading-relaxed pt-1">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* SLIDE 3: Sonuç */}
        <motion.div 
          style={{ opacity: slide3Opacity, y: slide3Y }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30 p-4"
        >
          <div className="w-full max-w-4xl bg-[var(--color-kea-orange)] rounded-[2.5rem] p-8 md:p-12 shadow-[0_0_80px_rgba(var(--color-kea-orange-rgb),0.3)] flex flex-col items-center">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-[#001726] text-center mb-8">
              {isTr ? 'Sonuç' : 'Conclusion'}
            </h3>
            
            <p className="text-lg md:text-2xl text-[#001726] font-medium leading-relaxed text-center">
              {isTr 
                ? 'Katılımcılar hataları ezberlemez; hatayı görür, yaşar, analiz eder ve çözer. Bu yaklaşım, KEA’yı emaye teknolojilerinde dünyanın ilk uygulamalı hata simülasyon ve problem çözme eğitim merkezlerinden biri haline getirmektedir.'
                : 'Participants do not memorize errors; they see, experience, analyze, and solve the error. This approach makes KEA one of the world’s first applied error simulation and problem-solving training centers in enamel technologies.'}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
