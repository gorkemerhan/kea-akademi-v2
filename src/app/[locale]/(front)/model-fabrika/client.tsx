'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { Settings, Target, Flame, Lightbulb, CheckCircle2 } from 'lucide-react'
import HybridSimulationSection from '@/components/ui/HybridSimulationSection'
import CinematicAiSection from '@/components/ui/CinematicAiSection'
import TrainingFlowSection from '@/components/ui/TrainingFlowSection'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

const methodologies = [
  {
    icon: Settings,
    color: 'var(--color-kea-orange)',
    title: {
      tr: 'Kontrollü Hata ve Problem Üretme Sistemi',
      en: 'Controlled Error and Problem Generation System'
    },
    desc: {
      tr: 'KEA’nın özgün eğitim yaklaşımıdır.\nKatılımcılar, eğitim amacıyla kontrollü olarak oluşturulan hata senaryolarını analiz eder ve kök nedenlerini belirleyerek çözüm geliştirir.',
      en: 'KEA’s unique training approach.\nParticipants analyze controlled error scenarios created for training purposes, determine root causes, and develop solutions.'
    }
  },
  {
    icon: Target,
    color: 'var(--color-kea-petrol)',
    title: {
      tr: 'Kalite Kontrol ve Hata Analizi',
      en: 'Quality Control and Error Analysis'
    },
    desc: {
      tr: 'Kalite ve proses geliştirme ekiplerine yönelik program.\n• Yüzey Hataları Analizi\n• Fish Scale, Pinhole ve Blister Hataları\n• Renk ve Parlaklık Kontrolü vb\n• Kamera Destekli Kalite Sistemleri\n• Laboratuvar Testleri',
      en: 'Program for quality and process development teams.\n• Surface Error Analysis\n• Fish Scale, Pinhole, and Blister Errors\n• Color and Gloss Control etc.\n• Camera-Assisted Quality Systems\n• Laboratory Tests'
    }
  },
  {
    icon: Flame,
    color: 'var(--color-kea-pink)',
    title: {
      tr: 'Fırın ve Pişirme Teknolojileri',
      en: 'Furnace and Firing Technologies'
    },
    desc: {
      tr: 'Fırın operatörleri, mühendisler ve teknik yöneticiler için.\n• Fırın Atmosferi Yönetimi\n• Yanma Sistemleri\n• Isı Transferi\n• Enerji Verimliliği\n• Proses Optimizasyonu',
      en: 'For furnace operators, engineers, and technical managers.\n• Furnace Atmosphere Management\n• Combustion Systems\n• Heat Transfer\n• Energy Efficiency\n• Process Optimization'
    }
  },
  {
    icon: Lightbulb,
    color: 'var(--color-kea-yellow)',
    title: {
      tr: 'Eğitici Geliştirme Programı',
      en: 'Trainer Development Program'
    },
    desc: {
      tr: 'Teknik bilgi ve deneyimini eğitim ortamına taşımak isteyen uzmanlar için.\n• Eğitim Tasarımı\n• Sunum Teknikleri\n• Uygulamalı Eğitim Yönetimi\n• Değerlendirme Sistemleri\n• Eğitmen Sertifikasyonu',
      en: 'For experts who want to bring their technical knowledge and experience to the training environment.\n• Training Design\n• Presentation Techniques\n• Applied Training Management\n• Evaluation Systems\n• Trainer Certification'
    }
  }
]

export default function ModelFabrikaClient() {
  const locale = useLocale()
  const isTr = locale === 'tr'

  return (
    <>
      {/* Standard Site Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/home.jpg" alt="Model Fabrika" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)] via-[var(--color-kea-navy)]/80 to-[var(--color-kea-navy)]/40" />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-8 drop-shadow-md"
          >
            {isTr ? 'Model Fabrika' : 'Model Factory'}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto rounded-full shadow-lg shadow-[var(--color-kea-orange)]/50" />
        </div>
      </section>

      {/* 1. Split Layout Section */}
      <section className="bg-white py-16 md:py-24 relative overflow-hidden">
        {/* Subtle dot pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left: Content */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-kea-navy)] mb-6 leading-tight">
                  {isTr ? 'KEA Model Fabrika Deneyimi' : 'KEA Model Factory Experience'}
                </h2>
                <div className="w-20 h-1 bg-[var(--color-kea-orange)] mb-6" />
              </div>

              <div className="space-y-6 text-lg text-gray-700 font-light leading-relaxed">
                <p>
                  {isTr 
                    ? 'Keskin EMAYE Akademisi’nin merkezinde yer alan Model Fabrika, katılımcılara gerçek üretim süreçlerini deneyimleme fırsatı sunar.'
                    : 'The Model Factory, located at the heart of Keskin Enamel Academy, offers participants the opportunity to experience real production processes.'}
                </p>
                
                <div className="bg-white p-6 md:p-8 rounded-2xl border-2 border-[var(--color-kea-petrol)]/10 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[var(--color-kea-orange)]" />
                  <p className="mb-4 text-gray-800 font-medium">{isTr ? 'Burada eğitimler;' : 'Here, trainings are conducted with the approach of:'}</p>
                  <p className="font-bold text-[var(--color-kea-navy)] text-lg tracking-wide flex flex-wrap gap-2 items-center">
                    {isTr ? 'Teori → Demonstrasyon → Uygulama → Hata Üretme → Analiz → Problem Çözme → Sonuç Değerlendirme' : 'Theory → Demonstration → Application → Error Generation → Analysis → Problem Solving → Result Evaluation'}
                  </p>
                  <p className="mt-4 text-gray-800 font-medium">{isTr ? 'yaklaşımıyla yürütülür.' : ''}</p>
                </div>

                <p>
                  {isTr
                    ? 'Katılımcılar yalnızca doğru prosesi öğrenmez; aynı zamanda hataları tanımlamayı, kök nedenleri bulmayı ve sürdürülebilir çözümler geliştirmeyi öğrenir.'
                    : 'Participants not only learn the correct process; they also learn to identify errors, find root causes, and develop sustainable solutions.'}
                </p>
              </div>
            </motion.div>

            {/* Right: Image */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative p-2 md:p-4 bg-white rounded-[2rem] shadow-2xl border border-gray-100 group">
                <div className="absolute -inset-1 bg-gradient-to-tr from-[var(--color-kea-petrol)]/20 to-[var(--color-kea-orange)]/20 rounded-[2.2rem] blur-sm -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-gray-100/50">
                  <Image 
                    src="/images/model-fabrika.png" 
                    alt="Model Fabrika"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

          </div>

          {/* 2 & 3. Methodology Cards & Philosophy Quote (Now flowing within the same section) */}
          <div className="mt-20 md:mt-32">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto mb-16">
            {methodologies.map((mod, i) => {
              const Icon = mod.icon
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-gray-50 flex flex-col"
                >
                  <div className="mb-6">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: mod.color }}
                    >
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--color-kea-navy)] leading-snug">
                      {isTr ? mod.title.tr : mod.title.en}
                    </h3>
                  </div>
                  
                  <div className="text-gray-600 text-sm leading-relaxed space-y-3 flex-grow">
                    {(isTr ? mod.desc.tr : mod.desc.en).split('\n').map((paragraph, idx) => {
                      if (paragraph.trim().startsWith('•')) {
                        return (
                          <div key={idx} className="flex gap-3 items-start">
                            <CheckCircle2 size={18} className="text-[var(--color-kea-orange)] shrink-0 mt-1" />
                            <span>{paragraph.replace('•', '').trim()}</span>
                          </div>
                        )
                      }
                      return <p key={idx} className="mb-4">{paragraph}</p>
                    })}
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div 
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-sm font-bold text-[var(--color-kea-petrol)] mb-4 tracking-widest uppercase">
              {isTr ? 'KEA Eğitim Felsefesi' : 'KEA Training Philosophy'}
            </h2>
            
            <div className="relative inline-block px-8 md:px-12">
              <span className="absolute top-0 left-0 text-5xl md:text-6xl text-[var(--color-kea-orange)]/20 font-serif leading-none">"</span>
              <p className="text-xl md:text-2xl font-serif font-bold text-[var(--color-kea-navy)] leading-snug italic relative z-10">
                {isTr 
                  ? 'Bilgiyi öğrenmek yeterli değildir. Bilgiyi uygulayabilmek, analiz edebilmek ve geliştirebilmek gerçek uzmanlığı oluşturur.'
                  : 'Learning knowledge is not enough. Being able to apply, analyze, and develop knowledge creates true expertise.'}
              </p>
              <span className="absolute bottom-0 right-0 text-5xl md:text-6xl text-[var(--color-kea-orange)]/20 font-serif leading-none">"</span>
            </div>
          </motion.div>
          </div>
        </div>
      </section>
      {/* 4. Hybrid Scroll-Driven Animation Section */}
      <HybridSimulationSection isTr={isTr} />

      {/* Spacer to isolate scroll timing and provide a reading buffer */}
      <div className="w-full h-[30vh] bg-[var(--color-kea-navy)] pointer-events-none" />

      {/* 5. AI Defect Analysis Cinematic Scroll Sequence */}
      <CinematicAiSection isTr={isTr} />

      {/* 6. Training Flow Timeline (Natural Scroll) */}
      <TrainingFlowSection isTr={isTr} />

    </>
  )
}
// Force HMR reload Mon Jul 13 05:50:43 +03 2026
