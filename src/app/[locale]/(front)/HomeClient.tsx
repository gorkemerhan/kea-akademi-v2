'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BookOpen, Monitor, Award, FlaskConical, Quote } from 'lucide-react'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import FloatingContactForm from '@/components/home/FloatingContactForm'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 }
}

const staticContent = {
  tr: {
    heroSlogan: ['KEA UZMANI OL', 'ÇÖZÜMÜN PARÇASI OL'],
    heroBtn: 'Detayları Keşfet',
    whatTitle: 'KEA Nedir?',
    whatText: 'Keskin Emaye Akademisi (KEA), emaye sektöründeki teknik eğitim ve uzmanlık ihtiyacını karşılamak amacıyla, Kocaeli merkezli eğitim platformudur. Başta Sakarya Üniversitesi olmak üzere önde gelen üniversiteler ve sektörün duayen isimleriyle yapılan iş birliği protokolleri, model fabrika tesisi ile sektör paydaşlarına ve öğrencilere emaye teknolojileri konusunda teorik ve pratiği birleştiren eğitimler sunmaktadır.',
    whatLink: 'Detaylı Bilgi',
    trainingQuote: '"KEA’da eğitim, sadece bir sınıfta ders dinlemek değil; sahada çözüm üretmektir. Model Fabrika yaklaşımımızla, teorik bilgiyi doğrudan endüstriyel uygulama ile birleştiriyoruz. Mikroskop altında hata analizlerinden (Hata Atlası), fırın atmosferi optimizasyonuna kadar tüm süreçleri bizzat simüle ederek, bilgiyi işletme içinde kalıcı bir kültüre dönüzüştürüyoruz."',
    trainingLabel: 'Uygulamalı Eğitim Tanıtımı',
    modulesSubtitle: 'Eğitim Modülleri',
    modulesTitle: 'Eğitim ve Dönüşüm Adımları (Eğitim Modülleri)',
    modules: [
      {
        icon: BookOpen,
        color: 'var(--color-kea-petrol)',
        title: 'Teorik Eğitimler:',
        items: ['Emaye kimyası, frit teknolojisi, yüzey hazırlığı, pişirme süreçleri', '5 gün süreli sınıf veya çevrimiçi eğitimler'],
      },
      {
        icon: FlaskConical,
        color: 'var(--color-kea-orange)',
        title: 'Pratik Eğitimler:',
        items: ['Tartım, karıştırma, kaplama, fırınlama, kalite kontrol çalışmalarını içerir', '5 gün süreli uygulamalı saha eğitimi'],
      },
      {
        icon: Monitor,
        color: 'var(--color-kea-pink)',
        title: 'Dijital Eğitim:',
        items: ['Video içerikler, online testler, öğrenme izleme sistemi'],
      },
      {
        icon: Award,
        color: '#7c3aed',
        title: 'Sertifika Sınavı:',
        items: ['Çoktan seçmeli + uygulamalı değerlendirme'],
      },
    ],
    uniTitle: 'Üniversite İşbirlikleri',
    uniText: 'Keskin Emaye Akademisi (KEA), sanayi-universite entegrasyonu kapsamında başta Sakarya Üniversitesi (SAÜ) olmak üzere, dünyanın önde gelen üniversiteleriyle stratejik iş birlikleri ve resmi protokoller yürütmektedir. Bu işbirlikleri emaye teknolojileri üzerine ortak AR-GE projeleri geliştirmeyi, uluslararası bilimsel bilgi birikimini doğrudan üretim sahasına aktarmayı ve sektörel eğitim müfredatlarını dünya standartlarında yapılandırmayı temel alır.',
    uniBtn: 'Üniversiteleri Gör',
  },
  en: {
    heroSlogan: ['BE THE KEA EXPERT', 'BE THE SOLUTION'],
    heroBtn: 'Explore Courses',
    whatTitle: 'What is KEA?',
    whatText: 'Keskin Enamel Academy (KEA) is an education platform based in Kocaeli, established to meet the technical training and specialization needs in the enamel sector. Through cooperation protocols carried out with leading universities, primarily Sakarya University, and distinguished figures of the industry, it offers trainings that combine theory and practice in enamel technologies to industry stakeholders and students with its model factory facility.',
    whatLink: 'Learn More',
    trainingQuote: '"At KEA, training is not just listening to lectures in a classroom; it is producing solutions in the field. With our Model Factory approach, we combine theoretical knowledge directly with industrial application. From defect analysis under the microscope (Defect Atlas) to furnace atmosphere optimization, we simulate all processes firsthand, transforming knowledge into a permanent culture within the enterprise."',
    trainingLabel: 'Applied Training Introduction',
    modulesSubtitle: 'Training Modules',
    modulesTitle: 'Training and Transformation Steps (Training Modules)',
    modules: [
      {
        icon: BookOpen,
        color: 'var(--color-kea-petrol)',
        title: 'Theoretical Trainings:',
        items: ['Enamel chemistry, frit technology, surface preparation, firing processes', '5-day classroom or online trainings'],
      },
      {
        icon: FlaskConical,
        color: 'var(--color-kea-orange)',
        title: 'Practical Trainings:',
        items: ['Includes weighing, mixing, coating, firing, and quality control processes', '5-day applied field training'],
      },
      {
        icon: Monitor,
        color: 'var(--color-kea-pink)',
        title: 'Digital Training:',
        items: ['Video content, online tests, learning tracking system'],
      },
      {
        icon: Award,
        color: '#7c3aed',
        title: 'Sertifika Sınavı:',
        items: ['Multiple choice + practical evaluation'],
      },
    ],
    uniTitle: 'University Collaborations',
    uniText: 'Keskin Enamel Academy (KEA), within the scope of industry-university integration, carries out strategic collaborations and official protocols with leading universities worldwide, primarily Sakarya University (SAÜ). These collaborations are based on developing joint R&D projects on enamel technologies, transferring international scientific knowledge directly to the production field, and structuring sectoral training curricula in line with global standards.',
    uniBtn: 'See Universities',
  }
}

export default function HomeClient({ stats }: { stats: any[] }) {
  const locale = useLocale() as 'tr' | 'en'
  const c = staticContent[locale] ?? staticContent.tr

  return (
    <div className="flex flex-col min-h-screen">

      {/* Slogan Section */}
      <section className="relative pt-[140px] pb-10 md:py-48 bg-[#001c26] overflow-hidden min-h-[100dvh] md:min-h-[700px] flex items-start md:items-center">
        <div className="absolute inset-0 z-0">
          {/* Desktop Image */}
          <div className="hidden md:block absolute inset-0">
            <Image 
              src="/images/hero-phoenix.png" 
              alt="KEA Hero Phoenix Background Desktop" 
              fill 
              className="object-cover object-[80%_center] opacity-90"
              priority
            />
          </div>
          {/* Mobile Image */}
          <div className="block md:hidden absolute inset-0">
            <Image 
              src="/images/hero-phoenix-mobile.png" 
              alt="KEA Hero Phoenix Background Mobile" 
              fill 
              className="object-cover object-[50%_10%] opacity-90"
              priority
            />
          </div>
          {/* Gradients for Text Readability */}
          {/* Desktop: Darken left and bottom */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#001726] via-[#001726]/70 to-transparent" />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#001726] via-transparent to-transparent opacity-80" />
          
          {/* Mobile: Darken top for text, leave the rest vivid */}
          <div className="block md:hidden absolute inset-0 bg-gradient-to-b from-[#001726] via-[#001726]/40 to-transparent h-[70%]" />
          <div className="block md:hidden absolute inset-0 bg-gradient-to-t from-[#001726] via-transparent to-transparent h-[20%] top-auto" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 mt-10 md:mt-0">
          <div className="w-full text-left">
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[1.5rem] min-[375px]:text-[1.65rem] min-[414px]:text-[1.85rem] sm:text-4xl leading-[1.2] md:text-5xl lg:text-6xl font-serif font-bold mb-6 md:mb-10 tracking-normal md:tracking-wide"
            >
              <span className="text-[var(--color-kea-orange)] block mb-1 md:mb-2 whitespace-nowrap">{c.heroSlogan[0]}</span>
              <span className="text-white block whitespace-nowrap">{c.heroSlogan[1]}</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link 
                href="/egitimler" 
                className="inline-flex items-center gap-2 bg-[var(--color-kea-orange)] hover:bg-[#e67300] text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(245,124,0,0.4)]"
              >
                {c.heroBtn} <ArrowRight size={16} className="md:w-5 md:h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KEA Nedir? Section */}
      <section className="relative py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)] mb-6">
                {c.whatTitle}
              </h2>
              <div className="w-20 h-1 bg-[var(--color-kea-orange)] mb-8" />
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {c.whatText}
              </p>
              <Link href="/hakkimizda" className="text-[var(--color-kea-petrol)] font-bold inline-flex items-center gap-2 hover:text-[var(--color-kea-navy)] transition-colors">
                {c.whatLink} <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative aspect-[4/5] md:aspect-auto md:h-[420px] w-full rounded-3xl overflow-hidden shadow-2xl mt-8 md:mt-0"
            >
              <Image 
                src="/images/kea-nedir-classroom.png" 
                alt="KEA Eğitim Uygulaması" 
                fill 
                className="object-cover object-[75%_center] md:object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-kea-navy)]/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* İstatistikler Barı (Dynamic) */}
      <section className="py-20 bg-[var(--color-kea-navy)] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-kea-petrol)] opacity-20" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className={`grid grid-cols-2 ${stats.length > 2 ? 'md:grid-cols-3' : ''} gap-8 text-center`}>
            {stats.length === 0 && (
              <div className="col-span-full opacity-40">Veriler güncelleniyor...</div>
            )}
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-6"
              >
                <div className="text-5xl md:text-6xl font-bold text-[var(--color-kea-orange)] mb-3">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-base opacity-80 tracking-wide">{stat.title?.[locale] || stat.title?.tr || ''}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Uygulamalı Eğitim Tanıtımı (Quote) */}
      <section className="py-20 bg-[var(--color-kea-navy)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl text-center text-white">
          <motion.div {...fadeInUp}>
            <Quote size={64} className="text-[var(--color-kea-orange)] mx-auto mb-8 opacity-80" />
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-serif italic">
              {c.trainingQuote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Eğitim Modülleri */}
      <section className="py-24 bg-[var(--color-kea-light)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-[var(--color-kea-orange)]/10 text-[var(--color-kea-orange)] font-bold text-sm rounded-full mb-6 uppercase tracking-widest">
              {c.modulesSubtitle}
            </span>
            <h2 className="text-3xl md:text-4xl leading-[1.4] md:leading-normal font-serif font-bold text-[var(--color-kea-navy)] mb-6">
              {c.modulesTitle.split('(')[0]}
              {c.modulesTitle.split('(')[1] && (
                <span className="font-normal block mt-1 md:inline md:mt-0">
                  ({c.modulesTitle.split('(')[1]}
                </span>
              )}
            </h2>
            <div className="w-20 h-1 bg-[var(--color-kea-orange)] mx-auto" />
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.modules.map((mod, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group hover:-translate-y-1 flex flex-col"
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: mod.color }}
                >
                  <mod.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-kea-navy)] mb-4">{mod.title}</h3>
                <ul className="space-y-2 flex-grow">
                  {mod.items.map((item, j) => (
                    <li key={j} className="text-gray-600 text-sm leading-relaxed flex gap-2">
                      <span className="text-[var(--color-kea-orange)] mt-1 shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Üniversite İşbirlikleri */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)] mb-6">
                {c.uniTitle}
              </h2>
              <div className="w-20 h-1 bg-[var(--color-kea-orange)] mb-8" />
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {c.uniText}
              </p>
              <Link 
                href="/universiteler" 
                className="inline-flex items-center gap-2 bg-[var(--color-kea-navy)] hover:bg-[#002842] text-white px-7 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-md"
              >
                {c.uniBtn} <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-[var(--color-kea-light)] rounded-3xl p-10 border border-gray-100 shadow-lg"
            >
              <div className="space-y-4">
                {['Ortak AR-GE Projeleri', 'Uluslararası Eğitim Müfredatı', 'Saha Uygulama Protokolleri', 'Akademik Danışmanlık'].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 bg-white rounded-xl px-6 py-4 shadow-sm"
                  >
                    <div className="w-2 h-2 rounded-full bg-[var(--color-kea-orange)] shrink-0" />
                    <span className="font-medium text-[var(--color-kea-navy)]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Chatbot Contact Form Button */}
      <FloatingContactForm />
    </div>
  )
}
