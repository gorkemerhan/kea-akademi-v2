'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { Settings, Target, Flame, Lightbulb, CheckCircle2 } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

const methodologies = [
  {
    icon: Settings,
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
        <div className="absolute inset-0 bg-gradient-to-tl from-[var(--color-kea-navy)]/95 to-[#002842]/90 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070')] bg-cover bg-center opacity-20" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-8"
          >
            {isTr ? 'Model Fabrika' : 'Model Factory'}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-8" />
        </div>
      </section>

      {/* 1. Split Layout Section */}
      <section className="bg-white py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left: Image */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group">
                <Image 
                  src="/images/model-fabrika.png" 
                  alt="Model Fabrika"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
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
                
                <div className="bg-[var(--color-kea-light)] p-6 rounded-2xl border border-gray-200">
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

          </div>
        </div>
      </section>

      {/* 2. Philosophy Quote Section */}
      <section className="py-20 md:py-32 bg-[var(--color-kea-light)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-kea-petrol)] mb-8 tracking-widest uppercase text-sm">
              {isTr ? '• KEA Eğitim Felsefesi •' : '• KEA Training Philosophy •'}
            </h2>
            
            <div className="relative">
              <span className="absolute -top-12 -left-8 text-8xl text-[var(--color-kea-orange)]/20 font-serif">"</span>
              <p className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-kea-navy)] leading-tight italic relative z-10">
                {isTr 
                  ? 'Bilgiyi öğrenmek yeterli değildir. Bilgiyi uygulayabilmek, analiz edebilmek ve geliştirebilmek gerçek uzmanlığı oluşturur.'
                  : 'Learning knowledge is not enough. Being able to apply, analyze, and develop knowledge creates true expertise.'}
              </p>
              <span className="absolute -bottom-24 -right-8 text-8xl text-[var(--color-kea-orange)]/20 font-serif">"</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Methodology Cards Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {methodologies.map((mod, i) => {
              const Icon = mod.icon
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-[var(--color-kea-light)] rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 group"
                >
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-[var(--color-kea-navy)] text-white rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[var(--color-kea-petrol)] transition-all duration-300">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--color-kea-navy)] leading-snug">
                      {isTr ? mod.title.tr : mod.title.en}
                    </h3>
                  </div>
                  
                  <div className="text-gray-600 text-base leading-relaxed space-y-3 pl-2">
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
        </div>
      </section>
    </>
  )
}
