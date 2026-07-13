'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronDown, FileText, Share2 } from 'lucide-react'
import { useLocale } from 'next-intl'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

const tuzukVerisi = [
  {
    section: "1. BÖLÜM – GENEL HÜKÜMLER",
    articles: [
      {
        title: "Madde 1 – Kuruluş",
        content: "Bu tüzük, Keskin Kimya Sanayi ve Ticaret A.Ş. bünyesinde faaliyet gösterecek olan Keskin Emaye Akademisi’nin kurulması, işleyişi ve yönetimine ilişkin esasları düzenler."
      },
      {
        title: "Madde 2 – Akademinin Adı",
        content: "Akademinin tam adı “Keskin Emaye Akademisi”dir. Kısaca “KEA” olarak da anılır."
      },
      {
        title: "Madde 3 – Merkez",
        content: "Akademinin merkezi Kocaeli ilinde, Keskin Kimya üretim tesislerinde yer alır. Gerekli görüldüğü takdirde Türkiye’nin başka bölgelerinde veya yurt dışında temsilcilikler, eğitim merkezleri açılabilir."
      },
      {
        title: "Madde 4 – Hukuki Statü",
        content: "Keskin EMAYE Akademisi, Keskin Kimya’nın bir iç organizasyonudur. Tüzel kişiliği bulunmaz. Tüm mali ve idari sorumluluk Keskin Kimya A.Ş. uhdesindedir."
      }
    ]
  },
  {
    section: "2. BÖLÜM – AMAÇ, FAALİYETLER VE İLKELER",
    articles: [
      {
        title: "Madde 5 – Amaçlar",
        content: "Akademi, aşağıdaki amaçlar doğrultusunda faaliyet gösterir:\n• Emaye teknolojileri, frit üretimi ve yüzey kaplama alanında eğitim, araştırma ve uygulama çalışmaları yapmak,\n• Üniversiteler, sanayi kuruluşları ve meslek liseleriyle iş birliği içinde nitelikli iş gücü yetiştirmek,\n• Endüstriyel emaye bilgisinin yaygınlaştırılması ve Ar-Ge yetkinliklerinin artırılması,\n• Kurumsal hafızanın oluşturulması ve paylaşılması."
      },
      {
        title: "Madde 6 – Faaliyet Alanları",
        content: "• Teorik ve pratik eğitimler (sertifika programları, seminerler, teknik geziler),\n• Üniversite iş birlikleriyle ders programları geliştirme,\n• Endüstriyel uygulamalı eğitim laboratuvarları kurma,\n• Yayın, teknik doküman ve multimedya içerikleri hazırlama,\n• Ulusal ve uluslararası projelere katılım."
      },
      {
        title: "Madde 7 – Temel İlkeler",
        content: "• Bilimsel yaklaşım ve güncel teknoloji ile eğitim,\n• Şeffaflık, kalite ve sürekli gelişim,\n• İş sağlığı, güvenliği ve çevre duyarlılığı,\n• Sanayi-üniversite iş birliğini teşvik."
      }
    ]
  },
  {
    section: "3. BÖLÜM – ORGANLAR VE GÖREVLER",
    articles: [
      {
        title: "Madde 8 – Akademi Organları",
        content: "• Akademi Yürütme Kurulu\n• Akademik Danışma Kurulu\n• Eğitim Koordinatörlüğü\n• Teknik Uygulama ve Laboratuvar Sorumluları"
      },
      {
        title: "Madde 9 – Yürütme Kurulu Görevleri",
        content: "• Akademinin stratejik hedeflerini belirlemek,\n• Yıllık program ve bütçeyi onaylamak,\n• İş birliklerini ve protokolleri yönetmek,\n• Akademik kadro, eğitmen ve koordinatörleri atamak."
      },
      {
        title: "Madde 10 – Akademik Danışma Kurulu",
        content: "• Üniversite temsilcileri, sektör uzmanları ve akademisyenlerden oluşur.\n• Eğitim müfredatı, kalite, yeni teknolojiler ve Ar-Ge projeleri konularında rehberlik eder."
      },
      {
        title: "Madde 11 – Eğitim Koordinatörlüğü",
        content: "• Eğitim programlarının yürütülmesinden sorumludur.\n• Eğitmen görevlendirme, içerik planlama ve uygulamaları yönetir."
      }
    ]
  },
  {
    section: "4. BÖLÜM – EĞİTİM PROGRAMLARI",
    articles: [
      {
        title: "Madde 12 – Eğitim Türleri",
        content: "• Teknik Sertifika Programları\n• Üniversite Öğrencilerine Yönelik Teorik-Uygulamalı Dersler\n• Kurumsal Eğitimler (İSG, Kalite, Üretim Sistemleri vb.)\n• Online ve Uzaktan Eğitim Modülleri"
      },
      {
        title: "Madde 13 – Sertifikalandırma",
        content: "Katılımcılara eğitim sonunda Keskin EMAYE Akademisi ve varsa iş birliği yapılan üniversitenin ortak logolu katılım veya başarı sertifikası verilir."
      }
    ]
  },
  {
    section: "5. BÖLÜM – MALİ HÜKÜMLER",
    articles: [
      {
        title: "Madde 14 – Finansman",
        content: "• Tüm finansal kaynak Keskin Kimya A.Ş. tarafından sağlanır.\n• Proje bazlı destekler, sponsorluklar ve kamu desteklerinden yararlanabilir."
      },
      {
        title: "Madde 15 – Ücretlendirme",
        content: "• Kurumsal dış eğitimler ve sertifika programları ücretli olabilir.\n• Üniversite öğrencileri için uygulamalı dersler protokol kapsamındadır."
      }
    ]
  },
  {
    section: "6. BÖLÜM – YÜRÜRLÜK VE DEĞİŞİKLİKLER",
    articles: [
      {
        title: "Madde 16 – Tüzük Değişikliği",
        "content": "Tüzük, Keskin Kimya Yönetim Kurulu’nun onayı ile değiştirilebilir."
      },
      {
        title: "Madde 17 – Yürürlük",
        content: "Bu tüzük, 2024 yılı Eylül ayı itibariyle yürürlüğe girer."
      }
    ]
  }
]

export default function OrganizasyonClient({ initialChartUrl }: { initialChartUrl: string | null }) {
  const [openArticle, setOpenArticle] = useState<string | null>(null)
  const locale = useLocale()
  
  const toggleArticle = (title: string) => {
    setOpenArticle(openArticle === title ? null : title)
  }

  const isTr = locale === 'tr'

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-kea-navy)]/95 to-[var(--color-kea-petrol)]/80 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070')] bg-cover bg-center opacity-30" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            {isTr ? 'Organizasyon Şeması ve Tüzük' : 'Organization Chart & Rules'}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-8" />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light"
          >
            {isTr 
              ? 'Akademimizin kurumsal yapısı, işleyişi ve temel ilkelerini detaylandıran yönetim şeması ve kuruluş tüzüğü.' 
              : 'The management chart and founding charter detailing the corporate structure, functioning, and basic principles of our academy.'}
          </motion.p>
        </div>
      </section>

      {/* Organizasyon Şeması Section */}
      <section id="organizasyon-semasi" className="py-24 bg-[var(--color-kea-light)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.h2 
              {...fadeInUp}
              className="text-4xl font-serif font-bold text-[var(--color-kea-navy)] mb-4"
            >
              {isTr ? 'Organizasyon Şeması' : 'Organization Chart'}
            </motion.h2>
            <div className="w-20 h-1 bg-[var(--color-kea-petrol)] mx-auto mb-6" />
            <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-gray-600 max-w-2xl mx-auto text-lg">
              {isTr 
                ? 'Sürekli gelişim ve endüstriyel entegrasyon hedeflerimize ulaşmamızı sağlayan kurumsal yapımız.' 
                : 'Our corporate structure that enables us to achieve our goals of continuous development and industrial integration.'}
            </motion.p>
          </div>

          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="max-w-5xl mx-auto bg-white p-4 md:p-8 rounded-[2rem] shadow-2xl border border-gray-100"
          >
            {initialChartUrl ? (
              <div className="relative w-full aspect-[3/4] md:aspect-[4/3] rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
                <Image 
                  src={initialChartUrl}
                  alt="KEA Organizasyon Şeması"
                  fill
                  className="object-contain p-4 md:p-8"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                />
              </div>
            ) : (
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-50 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-200">
                <Share2 className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-2xl font-serif font-bold text-gray-400 mb-2">Şema Henüz Yüklenmedi</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Lütfen Sanity yönetim panelinden (Site Settings) Organizasyon Şeması görselini yükleyin.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Tüzük Accordion Section */}
      <section id="tuzuk" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <motion.div 
              {...fadeInUp}
              className="w-16 h-16 bg-[var(--color-kea-navy)] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
            >
              <FileText size={32} />
            </motion.div>
            <motion.h2 
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-kea-navy)] mb-4"
            >
              {isTr ? 'Keskin Emaye Akademisi Kuruluş Tüzüğü' : 'Keskin Enamel Academy Founding Charter'}
            </motion.h2>
            <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-8" />
          </div>

          <div className="space-y-12">
            {tuzukVerisi.map((sectionData, sectionIndex) => (
              <motion.div 
                key={sectionIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
              >
                <h3 className="text-2xl font-serif font-bold text-[var(--color-kea-petrol)] mb-6 border-b-2 border-gray-100 pb-4">
                  {sectionData.section}
                </h3>
                
                <div className="space-y-4">
                  {sectionData.articles.map((article, articleIndex) => {
                    const isOpen = openArticle === article.title;
                    return (
                      <div 
                        key={articleIndex}
                        className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-[var(--color-kea-petrol)] shadow-md' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                      >
                        <button
                          onClick={() => toggleArticle(article.title)}
                          className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-kea-orange)]"
                        >
                          <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-[var(--color-kea-petrol)]' : 'text-gray-800'}`}>
                            {article.title}
                          </span>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[var(--color-kea-petrol)]/10 text-[var(--color-kea-petrol)]' : 'bg-gray-100 text-gray-500'}`}>
                            <ChevronDown 
                              size={20} 
                              className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                            />
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                              <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                                <div className="text-gray-600 leading-relaxed space-y-2">
                                  {article.content.split('\n').map((paragraph, i) => (
                                    <p key={i}>{paragraph}</p>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
