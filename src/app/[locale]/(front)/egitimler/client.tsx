'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, FlaskConical, Microscope, Activity, ChevronRight, ChevronLeft } from 'lucide-react'
import { useLocale } from 'next-intl'
import { useRef, useState } from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 }
}

const staticContent = {
  tr: {
    heroTitle: 'Eğitim Programlarımız',
    heroSub: 'Bilgiyi Uygulamaya Dönüştüren Eğitim Modeli',
    heroDesc: `Keskin EMAYE Akademisi’nde eğitim, yalnızca teorik bilgi aktarımından ibaret değildir. Programlarımız; gerçek üretim süreçleri, laboratuvar uygulamaları, vaka çalışmaları ve kontrollü hata senaryoları ile desteklenerek katılımcıların analiz etme, problem çözme ve karar verme becerilerini geliştirmeyi hedefler.
Eğitimlerimiz, emaye teknolojileri alanında uluslararası standartlarda bilgi ve uygulama yetkinliği kazandırmak amacıyla tasarlanmıştır.`,
    coursesTitle: 'Eğitim Programlarımız',
    modulesTitle: 'KEA Eğitim Metodolojisi',
    ctaTitle: 'Eğitim Programlarımıza Katılmak İster Misiniz?',
    ctaBtn: 'Hemen Başvurun',
    staticModels: [
      {
        icon: BookOpen,
        color: 'var(--color-kea-petrol)',
        title: '1. Teorik Eğitim',
        desc: 'Bilimsel temellerin ve proses bilgilerinin aktarıldığı eğitim aşamasıdır.\n• Emaye Kimyası\n• Frit Teknolojileri\n• Hammadde Bilgisi\n• Yüzey Hazırlama\n• Kaplama Teknolojileri\n• Pişirme Sistemleri\n• Kalite Kontrol ve Test Metotları.',
      },
      {
        icon: FlaskConical,
        color: 'var(--color-kea-orange)',
        title: '2. Demonstrasyon',
        desc: 'Uzman eğitmenler tarafından gerçek ekipmanlar üzerinde uygulamalı gösterimler yapılır.\n• Emaye hazırlama\n• Viskozite ve yoğunluk ölçümleri\n• Kaplama uygulamaları\n• Fırın operasyonları\n• Kalite kontrol testleri.',
      },
      {
        icon: Microscope,
        color: 'var(--color-kea-pink)',
        title: '3. Uygulamalı Eğitim',
        desc: 'Katılımcılar üretim ve laboratuvar ekipmanlarını kullanarak uygulama yapar.\n• Kaplama uygulamaları\n• Pişirme çalışmaları\n• Numune hazırlama\n• Kalite ölçümleri\n• Proses optimizasyonu.',
      },
      {
        icon: Activity,
        color: '#7c3aed',
        title: '4. Vaka Analizi (Case Studies)',
        desc: 'Gerçek üretim problemleri ve müşteri uygulamaları üzerinden teknik değerlendirmeler gerçekleştirilir.\n• Kalite problemleri\n• Müşteri şikayetleri\n• Proses iyileştirme projeleri\n• Başarılı uygulama örnekleri.',
      },
    ]
  },
  en: {
    heroTitle: 'Our Trainings',
    heroSub: 'Expertise programs that combine theoretical knowledge with model factory applications.',
    coursesTitle: 'Our Training Programs',
    modulesTitle: 'Training Models',
    ctaTitle: 'Would You Like to Join Our Training Programs?',
    ctaBtn: 'Apply Now',
    staticModels: [
      {
        icon: BookOpen,
        color: 'var(--color-kea-petrol)',
        title: 'Theoretical Academy',
        desc: 'Technical curriculum prepared with engineering discipline, conveying the scientific foundations of enamel technology.',
      },
      {
        icon: FlaskConical,
        color: 'var(--color-kea-orange)',
        title: 'Model Factory Application',
        desc: 'Practical trainings and process simulations carried out on the production field, directly at the device.',
      },
      {
        icon: Microscope,
        color: 'var(--color-kea-pink)',
        title: 'Defect Atlas Analysis',
        desc: 'Diagnosis of production defects (black spots, pinholes, fish scales, etc.) in the laboratory with digital microscopy.',
      },
      {
        icon: Activity,
        color: '#7c3aed',
        title: 'Advanced Measurement Technologies',
        desc: 'System performance analysis with Datapaq in-furnace temperature mapping and rheological measurement equipment.',
      },
    ]
  }
}

interface EgitimlerClientProps {
  courses: any[]
}

export default function EgitimlerClient({ courses }: EgitimlerClientProps) {
  const locale = useLocale() as 'tr' | 'en'
  const c = staticContent[locale] ?? staticContent.tr
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState<number | null>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-kea-navy)] to-[var(--color-kea-pink)]/60 z-10" />
        <div className="absolute inset-0 bg-[url('/images/egitimler-hero.png')] bg-cover bg-center opacity-40" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            {c.heroTitle}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-pink)] mx-auto mb-6" />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 max-w-2xl mx-auto mb-4 font-medium"
          >
            {c.heroSub}
          </motion.p>
          {(c as any).heroDesc && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-white/70 max-w-3xl mx-auto leading-relaxed space-y-4"
            >
              {((c as any).heroDesc as string).split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Elegant Training Cards (Scrollable Slider) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 mb-12 flex justify-between items-end">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)]">
              {c.coursesTitle}
            </h2>
            <div className="w-20 h-1 bg-[var(--color-kea-pink)] mt-4" />
          </motion.div>
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[var(--color-kea-navy)] hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[var(--color-kea-navy)] hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-12 px-4 md:px-8 scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {courses.length === 0 && (
            <div className="flex-grow text-center py-20 text-gray-400">
              Eğitim programları yükleniyor...
            </div>
          )}
          {courses.map((course, i) => {
            const isActive = activeCard === i;
            return (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="min-w-[280px] md:min-w-[340px] bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] snap-start group cursor-pointer"
              onClick={() => setActiveCard(isActive ? null : i)}
            >
              <div className="relative h-[420px] overflow-hidden">
                {course.imageUrl && (
                  <Image 
                    src={course.imageUrl} 
                    alt={course.title?.[locale] || course.title?.tr || ''} 
                    fill 
                    className={`object-cover transition-transform duration-700 md:group-hover:scale-110 ${isActive ? 'scale-110' : ''}`}
                  />
                )}
                {/* Overlay to darken image on hover or tap */}
                <div className={`absolute inset-0 transition-colors duration-500 z-0 md:bg-[var(--color-kea-navy)]/0 md:group-hover:bg-[var(--color-kea-navy)]/85 ${isActive ? 'bg-[var(--color-kea-navy)]/85' : 'bg-[var(--color-kea-navy)]/0'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)] via-[var(--color-kea-navy)]/20 to-transparent" />
                
                <div className="absolute inset-0 p-10 flex flex-col justify-end text-white pointer-events-none relative z-10">
                  <h3 className={`text-2xl font-bold mb-4 transform md:translate-y-0 md:group-hover:-translate-y-2 transition-transform duration-300 ${isActive ? '-translate-y-2' : 'translate-y-0'}`}>
                    {course.title?.[locale] || course.title?.tr || course.title}
                  </h3>
                  <div className={`overflow-hidden transition-all duration-500 md:h-0 md:group-hover:h-auto md:opacity-0 md:group-hover:opacity-100 ${isActive ? 'h-auto opacity-100' : 'h-0 opacity-0'}`}>
                    <p className="text-white/80 text-sm leading-relaxed mb-6">
                      {course.content?.[locale] || course.content?.tr || course.content}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )})}
        </div>
      </section>

      {/* Training Models (Restored to Static) */}
      <section className="py-24 bg-[var(--color-kea-light)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)] mb-4">{c.modulesTitle}</h2>
            <div className="w-20 h-1 bg-[var(--color-kea-pink)] mx-auto" />
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.staticModels.map((mod, i) => {
              const IconComponent = mod.icon
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group hover:-translate-y-1 flex flex-col border border-gray-50"
                >
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: mod.color }}
                  >
                    <IconComponent size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-kea-navy)] mb-4">{mod.title}</h3>
                  <div className="text-gray-600 text-sm leading-relaxed mb-4 space-y-1.5">
                    {mod.desc.split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[var(--color-kea-navy)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-kea-pink)] rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">{c.ctaTitle}</h2>
            <Link href="/iletisim" className="inline-block bg-[var(--color-kea-pink)] hover:brightness-90 text-white px-12 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-2xl">
              {c.ctaBtn}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
