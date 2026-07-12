'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { GraduationCap, ShieldCheck, Microscope } from 'lucide-react'
import { useLocale } from 'next-intl'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

const content = {
  tr: {
    heroTitle: 'Üniversiteler',
    heroSub: `Keskin EMAYE Akademisi, emaye teknolojileri alanında bilgi üretimini, araştırma faaliyetlerini ve nitelikli insan kaynağı gelişimini desteklemek amacıyla üniversitelerle güçlü ve sürdürülebilir iş birlikleri kurmaktadır.
Bugün Akademimiz; Sakarya Üniversitesi (Türkiye), Buhara Devlet Teknik Üniversitesi (Özbekistan) ve Donghua Üniversitesi (Çin) ile geliştirdiği akademik iş birlikleri sayesinde bilgi, araştırma ve uygulamayı uluslararası ölçekte bir araya getirmektedir. 
Bu iş birlikleri kapsamında ortak eğitim programları, teknik seminerler, araştırma projeleri, öğrenci ve akademisyen etkileşimleri, sertifikasyon çalışmaları ve endüstriyel uygulama faaliyetleri yürütülmektedir.
Keskin EMAYE Akademisi’nin hedefi; üniversiteler ile sanayi arasında güçlü bir köprü oluşturarak emaye teknolojileri alanında küresel ölçekte tanınan bir bilgi ve mükemmeliyet merkezi haline gelmektir.`,
    listTitle: 'Üniversite İşbirlikleri',
    features: [
      { icon: GraduationCap, title: 'Ortak Müfredat', text: 'SAÜ ve diğer partner üniversitelerle hazırlanan bilimsel temelli eğitim içerikleri.' },
      { icon: ShieldCheck, title: 'Resmi Sertifikasyon', text: 'Üniversite onaylı ve sektörde geçerliliği olan eğitim sertifikaları.' },
      { icon: Microscope, title: 'AR-GE Projeleri', text: 'Üniversite laboratuvarları ile ortak yürütülen yeni nesil emaye teknolojileri araştırmaları.' },
    ],
    noUni: 'Henüz bir üniversite işbirliği eklenmedi.',
  },
  en: {
    heroTitle: 'University Collaborations',
    heroSub: 'Keskin Enamel Academy combines academic depth with industrial application power through its official collaboration protocol with Sakarya University (SAÜ). This strategic partnership aims to develop joint R&D projects, bring the training curriculum to scientific standards, and integrate advanced measurement techniques (Datapaq, Microscopy, etc.) into the production field. Thanks to this academic synergy, KEA continues to raise the level of technical competence in the enamel sector.',
    listTitle: 'University Collaborations',
    features: [
      { icon: GraduationCap, title: 'Joint Curriculum', text: 'Scientific-based training content prepared with SAÜ and other partner universities.' },
      { icon: ShieldCheck, title: 'Official Certification', text: 'University-approved and industry-valid training certificates.' },
      { icon: Microscope, title: 'R&D Projects', text: 'Next-generation enamel technology research conducted jointly with university laboratories.' },
    ],
    noUni: 'No university collaborations added yet.',
  }
}

export default function UniversitelerClient({ universities: dynamicUniversities }: { universities: any[] }) {
  const locale = useLocale() as 'tr' | 'en'
  const c = content[locale] ?? content.tr

  // Add Sakarya University as a static entry if not already in dynamic list
  const staticUniversities = [
    {
      _id: 'sau-static',
      name: 'Sakarya Üniversitesi',
      logoUrl: '/images/sau-logo.png'
    }
  ]

  const universities = [...staticUniversities, ...dynamicUniversities]

  return (
    <>
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tl from-[var(--color-kea-navy)]/95 to-[#002842]/90 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070')] bg-cover bg-center" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-8"
          >
            {c.heroTitle}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-8" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light space-y-4 text-justify md:text-center"
          >
            {c.heroSub.split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24 bg-white relative z-30">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* List Title */}
          <div className="text-center mb-16">
            <motion.h3 
              {...fadeInUp}
              className="text-3xl font-serif font-bold text-[var(--color-kea-navy)] mb-4"
            >
              {c.listTitle}
            </motion.h3>
            <div className="w-16 h-1 bg-[var(--color-kea-orange)] mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 max-w-6xl mx-auto">
            {universities.map((uni, index) => (
              <motion.div
                key={uni._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center gap-6 group"
              >
                <div className="w-full aspect-[4/3] bg-white rounded-3xl border border-gray-100 flex items-center justify-center p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] md:group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:group-hover:-translate-y-2 transition-all duration-300">
                  {uni.logoUrl ? (
                    <div className="relative w-full h-full grayscale-0 opacity-100 md:grayscale md:group-hover:grayscale-0 md:opacity-70 md:group-hover:opacity-100 transition-all">
                      <Image 
                        src={uni.logoUrl} 
                        alt={uni.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[var(--color-kea-light)] flex items-center justify-center text-[var(--color-kea-navy)] font-bold text-xl">
                      {uni.name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="font-bold text-[var(--color-kea-navy)] text-sm text-center px-4 group-hover:text-[var(--color-kea-orange)] transition-colors">
                  {uni.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Features below grid for better flow */}
          <div className="mt-32 grid sm:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {c.features.map((feat, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-kea-light)] text-[var(--color-kea-orange)] flex items-center justify-center shadow-sm mb-2">
                  <feat.icon size={32} />
                </div>
                <h4 className="font-bold text-[var(--color-kea-navy)] text-lg">{feat.title}</h4>
                <p className="text-gray-600 text-sm">{feat.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
