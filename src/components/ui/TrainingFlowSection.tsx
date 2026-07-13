'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

interface TrainingFlowSectionProps {
  isTr: boolean
}

const steps = [
  {
    tr: { title: "Normal Üretim", desc: "Laboratuvar ortamında referans parça (kusursuz) üretimi gerçekleştirilir." },
    en: { title: "Normal Production", desc: "Reference (defect-free) part production is carried out in the lab environment." }
  },
  {
    tr: { title: "Senaryo Seçimi", desc: "Eğitmen, sistem üzerinden kontrollü bir hata senaryosu seçer." },
    en: { title: "Scenario Selection", desc: "The instructor selects a controlled defect scenario via the system." }
  },
  {
    tr: { title: "Hata Üretimi", desc: "Sistem, seçilen senaryoya uygun olarak hatalı parçayı kasıtlı olarak üretir." },
    en: { title: "Defect Production", desc: "The system intentionally produces the defective part according to the selected scenario." }
  },
  {
    tr: { title: "Yüzey Analizi", desc: "Kursiyerler, görüntü işleme destekli sistemlerle yüzey kusurunu tespit edip analiz eder." },
    en: { title: "Surface Analysis", desc: "Trainees detect and analyze the surface defect using image processing supported systems." }
  },
  {
    tr: { title: "Laboratuvar Testleri", desc: "Kusurlu parça üzerinde detaylı laboratuvar ölçümleri ve testleri uygulanır." },
    en: { title: "Laboratory Tests", desc: "Detailed laboratory measurements and tests are applied on the defective part." }
  },
  {
    tr: { title: "Kök Neden Tespiti", desc: "Elde edilen analiz verileriyle hatanın kök nedeni (root-cause) belirlenir." },
    en: { title: "Root Cause Identification", desc: "The root cause of the defect is identified using the acquired analysis data." }
  },
  {
    tr: { title: "Düzeltici Aksiyon", desc: "Kök nedeni ortadan kaldırmak için düzeltici aksiyon (CAPA) geliştirilir ve sisteme girilir." },
    en: { title: "Corrective Action", desc: "Corrective actions (CAPA) are developed and entered into the system to eliminate the root cause." }
  },
  {
    tr: { title: "Doğrulama", desc: "Düzeltici aksiyon sonrası doğrulama üretimi yapılır ve sürecin başarısı test edilir." },
    en: { title: "Verification", desc: "Verification production is performed after the corrective action to test the process success." }
  }
]

export default function TrainingFlowSection({ isTr }: TrainingFlowSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Track the scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 80%"]
  })

  // Add a spring physics so the line fills smoothly instead of jumping
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <section ref={containerRef} className="relative w-full bg-[var(--color-kea-light)] py-16 md:py-20 overflow-hidden">
      
      {/* Background Watermark Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden">
        <img src="/images/stroke.png" alt="KEA Background Watermark" className="w-[150vw] md:w-[80vw] object-contain rotate-[-15deg] scale-125 md:scale-100" />
      </div>

      {/* Title */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-kea-navy)] mb-6">
          {isTr ? 'Eğitim Akışı' : 'Training Flow'}
        </h2>
        <div className="w-16 md:w-24 h-1.5 bg-gradient-to-r from-[var(--color-kea-petrol)] to-emerald-400 mx-auto rounded-full shadow-sm" />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative">
        
        {/* THE VERTICAL TIMELINE BACKDROP (Dim line) */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full" />
        
        {/* THE GLOWING VERTICAL LINE (Fills up as you scroll) */}
        <motion.div 
          className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--color-kea-petrol)] to-emerald-400 transform md:-translate-x-1/2 origin-top rounded-full shadow-[0_0_15px_rgba(20,122,115,0.8)] z-10"
          style={{ scaleY }}
        />

        {/* TIMELINE STEPS */}
        <div className="relative z-20 flex flex-col gap-6 md:gap-8">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0
            const stepNum = idx + 1

            return (
              <div key={idx} className={`flex w-full items-center justify-start md:justify-center`}>
                
                {/* Desktop: Alternating Left/Right */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                  className={`relative w-full pl-20 md:pl-0 md:w-5/12 flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} ${isEven ? 'md:pr-16 md:ml-auto md:mr-[50%]' : 'md:pl-16 md:mr-auto md:ml-[50%]'}`}
                >
                  
                  {/* Glowing Node / Dot */}
                  <div className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-[var(--color-kea-light)] shadow-md bg-[var(--color-kea-petrol)] left-[20px] ${isEven ? 'md:left-auto md:-right-[12px]' : 'md:right-auto md:-left-[12px]'}`} />

                  {/* Card Content */}
                  <div className="bg-white rounded-2xl p-5 md:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow w-full">
                    <span className="text-[var(--color-kea-petrol)] font-bold text-sm md:text-base tracking-widest uppercase mb-2 block">
                      {isTr ? `ADIM ${stepNum}` : `STEP ${stepNum}`}
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold text-[var(--color-kea-navy)] mb-3">
                      {isTr ? step.tr.title : step.en.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                      {isTr ? step.tr.desc : step.en.desc}
                    </p>
                  </div>

                </motion.div>
              </div>
            )
          })}
        </div>

        {/* CONCLUSION (Sonuç) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative z-20 mt-16 md:mt-20 max-w-4xl mx-auto"
        >
          <div className="bg-[var(--color-kea-navy)] rounded-[2rem] p-8 md:p-12 shadow-2xl border border-[var(--color-kea-petrol)]/40 relative overflow-hidden text-center">
            {/* Subtle glow background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-kea-petrol)]/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-1.5 bg-gradient-to-r from-[var(--color-kea-petrol)] to-emerald-400 rounded-full mb-6" />
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">
                {isTr ? "Sonuç" : "Conclusion"}
              </h3>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light">
                {isTr 
                  ? "Katılımcılar hataları ezberlemez; hatayı görür, yaşar, analiz eder ve çözer. Bu yaklaşım, KEA’yı emaye teknolojilerinde dünyanın ilk uygulamalı hata simülasyon ve problem çözme eğitim merkezlerinden biri haline getirmektedir."
                  : "Participants do not memorize errors; they see, experience, analyze, and solve the error. This approach makes KEA one of the world's first applied defect simulation and problem-solving training centers in enamel technologies."}
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
