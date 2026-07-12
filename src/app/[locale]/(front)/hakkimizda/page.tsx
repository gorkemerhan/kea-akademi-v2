'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Target, Eye, Building } from 'lucide-react'
import { useLocale } from 'next-intl'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 }
}

const content = {
  tr: {
    heroTitle: 'Hakkımızda',
    heroSub: 'Sektördeki 45 yıllık tecrübemizi akademik derinlik ve modern eğitim teknikleriyle harmanlıyoruz.',
    mainText: `Keskin EMAYE Akademisi (KEA), emaye teknolojileri alanında eğitim, araştırma ve uygulamayı bir araya getiren uluslararası bir bilgi ve gelişim merkezidir.

Keskin Kimya’nın kırk yılı aşkın endüstriyel deneyiminden güç alan Akademimiz; emaye teknolojileri, frit üretimi, yüzey kaplama, kalite sistemleri ve sürdürülebilir üretim alanlarında bilgi üretmeyi, paylaşmayı ve yeni nesil uzmanlar yetiştirmeyi amaçlamaktadır.

Üniversiteler, sanayi kuruluşları ve araştırma merkezleriyle kurduğumuz iş birlikleri sayesinde teorik bilgi ile uygulamalı deneyimi buluşturuyor; sektörün ihtiyaç duyduğu nitelikli insan kaynağının gelişimine katkı sağlıyoruz.

Keskin EMAYE Akademisi, emaye sektörünün bilgi merkezi olma hedefiyle geleceği şekillendiriyor.`,
    missionTitle: 'Misyonumuz',
    missionText: 'Emaye teknolojileri alanında bilgiyi üretmek, yaymak ve sektörün geleceğine yön verecek yetkinlikleri geliştirmek.',
    visionTitle: 'Vizyonumuz',
    visionText: 'Türkiye’yi emaye teknolojilerinde küresel bir bilgi merkezi haline getirmek.',
  },
  en: {
    heroTitle: 'About Us',
    heroSub: 'We blend our 45 years of experience in the sector with academic depth and modern training techniques.',
    mainText: 'Keskin Enamel Academy (KEA) is an education platform based in Kocaeli, established to meet the technical training and specialization needs in the enamel sector. Through cooperation protocols carried out with leading universities, primarily Sakarya University, and distinguished figures of the industry, it offers trainings that combine theory and practice in enamel technologies to industry stakeholders and students with its model factory facility.',
    missionTitle: 'Our Mission',
    missionText: 'The main reason for the existence of the academy is to base production quality and efficiency in the sector on scientific foundations by training qualified human resources specialized in technical fields such as enamel chemistry and frit technologies. In this direction, thanks to active cooperation established with universities, academic knowledge is combined with industrial practice, and the expertise levels of sector stakeholders are raised to international standards.',
    visionTitle: 'Our Vision',
    visionText: 'Keskin Enamel Academy aims to become the first and only education ecosystem in the world that provides training on enamel technologies and is accepted as a global reference in this field. Acting with the vision of being a knowledge center that shapes the future of the enamel world by supporting sectoral innovation with academic discipline, the academy represents the strongest technical training infrastructure of the sector.',
  }
}

export default function Hakkimizda() {
  const locale = useLocale() as 'tr' | 'en'
  const c = content[locale] ?? content.tr

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-kea-navy)]/95 to-[var(--color-kea-orange)]/60 z-10" />
        <div className="absolute inset-0 bg-[url('/images/hakkimizda-hero-new.jpg')] bg-cover bg-center opacity-40" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            {c.heroTitle}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-6" />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            {c.heroSub}
          </motion.p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[var(--color-kea-light)] text-[var(--color-kea-orange)] rounded-xl flex items-center justify-center">
                  <Building size={24} />
                </div>
                <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)]">{c.heroTitle}</h2>
              </div>
              <div className="w-20 h-1 bg-[var(--color-kea-orange)] mb-8" />
              <div className="text-lg text-gray-700 leading-relaxed border-l-4 border-[var(--color-kea-light)] pl-8 space-y-4">
                {c.mainText.split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="relative aspect-[4/5] md:aspect-auto md:h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl mt-8 md:mt-0"
            >
              <Image 
                src="/images/hakkimizda-meeting.jpg" 
                alt="KEA Hakkında" 
                fill 
                className="object-cover object-[75%_center] md:object-center"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Misyon & Vizyon Section */}
      <section className="py-24 bg-[var(--color-kea-light)]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div 
              id="misyon"
              {...fadeInUp}
              className="bg-[var(--color-kea-navy)] p-12 rounded-[2.5rem] text-white relative overflow-hidden group"
            >
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[var(--color-kea-orange)] rounded-full opacity-10 blur-3xl" />
              <div className="w-16 h-16 bg-[var(--color-kea-orange)] rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-6">{c.missionTitle}</h2>
              <p className="text-lg opacity-80 leading-relaxed font-medium">
                {c.missionText}
              </p>
            </motion.div>

            <motion.div 
              id="vizyon"
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 rounded-[2.5rem] text-[var(--color-kea-navy)] border border-gray-100 relative overflow-hidden group shadow-xl"
            >
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[var(--color-kea-petrol)] rounded-full opacity-10 blur-3xl" />
              <div className="w-16 h-16 bg-[var(--color-kea-petrol)] text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Eye size={32} />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-6">{c.visionTitle}</h2>
              <p className="text-lg text-gray-700 leading-relaxed font-medium">
                {c.visionText}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
