'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Globe, Sparkles, LayoutGrid, Info } from 'lucide-react'
import { useLocale } from 'next-intl'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 }
}

const content = {
  tr: {
    heroTitle: 'Emaye Nedir?',
    heroText: 'Emaye metal yüzeylere yapılan cam kaplamadır. Bu kaplama sayesinde yüzeylere ısı, korozyon, asit , buhar dayanımı gibi özellikler kazandırılmaktadır. Yani sadece bir kaplama türü değil, aynı zamanda metalin mukavemetini camın kimyasal direnci ve estetiğiyle birleştiren bir mühendislik çözümüdür. Kea olarak biz, geleneksel kaplama sanatını modern üretim teknikleriyle ve yetişmiş uzman kadrolarla birleştirerek en yüksek kalite standartlarına ulaşmayı hedefliyoruz.',
    artTitle: 'Cam ve Metalin Sanatı',
    artText: 'Emayeleme süreci, camın (emaye friti) ve metalin mükemmel uyumunu temsil eder. Metale özgü yapısal güç ile camın pürüzsüz, hijyenik ve dayanıklı yüzeyi, fırınlama aşamasında moleküler düzeyde birleşerek tek bir gövde haline gelir. Bu benzersiz bağ, mutfak gereçlerinden beyaz eşyaya, mimari panellerden endüstriyel tanklara kadar geniş bir yelpazede yüksek performanslı çözümler sunar.',
    sectorTitle: 'Sektör Bilgileri',
    sectorText: `Emaye teknolojileri; malzeme bilimi, yüzey mühendisliği ve sürdürülebilir üretimin buluştuğu stratejik bir uzmanlık alanıdır. Beyaz eşyadan enerji sistemlerine kadar geniş bir kullanım alanına sahip olan emaye, dayanıklılık, hijyen ve çevresel performans özellikleriyle modern endüstrinin vazgeçilmez malzemelerinden biridir.
Keskin EMAYE Akademisi, sektörel bilgi birikimini bilimsel yaklaşımla birleştirerek eğitim, araştırma ve uygulama faaliyetleri yürütmekte; emaye teknolojilerinin gelişimine ve uluslararası bilgi paylaşımına katkı sağlamaktadır.`,
    worldTitle: 'Dünyada Emaye Kullanımı',
    worldText: `Emaye, günümüz endüstrisinde yalnızca bir kaplama malzemesi değil; dayanıklılık, hijyen, estetik ve sürdürülebilirliği bir araya getiren stratejik bir yüzey mühendisliği teknolojisidir.
Beyaz eşya, enerji sistemleri, mimari uygulamalar, ulaşım, gıda ekipmanları ve endüstriyel üretim alanlarında milyonlarca ürünün performansını artıran emaye teknolojileri, dünya genelinde gelişmiş üretim sistemlerinin önemli bir parçası haline gelmiştir.
Artan kalite beklentileri, çevresel sorumluluklar ve teknolojik dönüşüm, sektörde sürekli bilgi üretimini ve uzmanlaşmayı gerekli kılmaktadır. Keskin EMAYE Akademisi, küresel gelişmeleri takip eden, bilimsel bilgi ile endüstriyel uygulamaları birleştiren ve emaye teknolojilerinin geleceğine katkı sağlayan uluslararası bir öğrenme ve iş birliği platformu olarak faaliyet göstermektedir.`,
  },
  en: {
    heroTitle: 'What is Enamel?',
    heroText: 'Enamel is a glass-based coating applied to metal surfaces. Through this process, surfaces gain resistance to heat, corrosion, acids, and steam while also achieving long-lasting durability and a refined appearance. More than simply a coating method, enamel represents an advanced engineering solution that combines the structural strength of metal with the chemical resistance and aesthetic qualities of glass. At Kea, we bring together the heritage of traditional enameling craftsmanship with modern production technologies and highly trained specialists to deliver solutions that meet the highest standards of quality, performance, and reliability.',
    artTitle: 'The Art of Glass and Metal',
    artText: 'The enameling process represents the perfect harmony of glass (enamel frit) and metal. The structural strength unique to metal and the smooth, hygienic, and durable surface of glass combine at the molecular level during the firing stage to become a single body. This unique bond offers high-performance solutions in a wide range of applications, from kitchenware to white goods, architectural panels to industrial tanks.',
    sectorTitle: 'Sector Information',
    sectorText: 'In industrial production, enamel has strategic importance in a wide range from home appliances to architectural panels, from industrial kitchen equipment to energy systems. With its heat resistance, hygienic surface structure, and corrosion prevention properties, it is an indispensable part of leading sectors such as automotive and construction. Our sectoral knowledge is structured to cover all processes in this wide area of use.',
    worldTitle: 'Enamel Usage in the World',
    worldText: 'In the global market, the use of enamel is increasing day by day along with sustainability and environmentally friendly production trends. Its 100% recyclable structure and long-lasting use make enamel a priority choice in world-standard production facilities. Our academy aims to increase global competitiveness by integrating these technological developments and modern application techniques (electrostatic systems, Datapaq optimizations, etc.) into local production fields.',
  }
}

export default function EmayeGenelBakis() {
  const locale = useLocale() as 'tr' | 'en'
  const c = content[locale] ?? content.tr

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section (Dark Navy with Circular Image and Title) */}
      <section id="emaye-hakkinda" className="relative pt-40 pb-24 md:pt-56 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-kea-navy)] to-[var(--color-kea-petrol)]/80 z-10" />
        <div className="absolute inset-0 bg-[url('/images/emaye-nedir-hero-bg.jpg')] bg-cover bg-center opacity-20" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-48 h-48 md:w-64 md:h-64 shrink-0"
              >
                <div className="absolute inset-0 rounded-full border-4 border-[var(--color-kea-green)] shadow-2xl overflow-hidden">
                  <Image 
                    src="/images/emaye-nedir-title.png" 
                    alt="Enamel Frit Shards" 
                    fill 
                    className="object-cover"
                  />
                </div>
              </motion.div>
              <div className="text-center md:text-left">
                <motion.h1 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-5xl md:text-7xl font-serif font-bold text-white mb-6"
                >
                  {c.heroTitle}
                </motion.h1>
                <div className="w-24 h-1 bg-[var(--color-kea-green)] mx-auto md:mx-0" />
              </div>
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl text-white/90 leading-relaxed border-l-4 border-[var(--color-kea-green)] pl-8"
            >
              {c.heroText}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Cam ve Metalin Sanatı */}
      <section id="emaye-sanati" className="py-24 relative overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/art-glass-metal-bg.png" 
            alt="Glass and Metal Fusion Background" 
            fill 
            className="object-cover opacity-[0.07]"
          />
          {/* Transition Mask - Top and Bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              {...fadeInUp}
              className="grid grid-cols-2 gap-4"
            >
              <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-lg mt-8">
                <Image src="/images/art-glass-metal-1.png" alt="Molten Glass" fill className="object-cover" />
              </div>
              <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-lg">
                <Image src="/images/art-glass-metal-2.png" alt="Electrostatic Process" fill className="object-cover" />
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[var(--color-kea-light)] text-[var(--color-kea-petrol)] rounded-xl flex items-center justify-center shadow-sm">
                  <Sparkles size={24} />
                </div>
                <h2 className="text-4xl font-serif font-bold text-[var(--color-kea-navy)]">{c.artTitle}</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {c.artText}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bilgi Kartları: Sektör & Dünya */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl space-y-12">
          
          {/* Sektör Bilgileri Kartı */}
          <motion.div 
            id="sektor-bilgileri"
            {...fadeInUp}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--color-kea-pink)] to-[#9e2746] text-white p-10 md:p-14 shadow-2xl"
          >
            <div className="absolute inset-0 z-0 opacity-40">
              <Image 
                src="/images/sector-bg-new.jpg" 
                alt="Sector Background" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-white text-gray-900 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                  <LayoutGrid size={28} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-wide">{c.sectorTitle}</h2>
                  <div className="w-20 h-1 bg-[var(--color-kea-green)] mt-2" />
                </div>
              </div>
              <div className="text-lg text-white/95 leading-relaxed font-light space-y-4">
                {c.sectorText.split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Dünyada Emaye Kullanımı Kartı */}
          <motion.div 
            id="dunyada-emaye"
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--color-kea-petrol)] to-[#0a4742] text-white p-10 md:p-14 shadow-2xl"
          >
            <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
              <Image 
                src="/images/world-enamel.png" 
                alt="World Map Pattern" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-transparent border-2 border-white text-white rounded-full flex items-center justify-center shrink-0 shadow-md">
                  <Globe size={28} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-wide">{c.worldTitle}</h2>
                  <div className="w-20 h-1 bg-[var(--color-kea-pink)] mt-2" />
                </div>
              </div>
              <div className="text-lg text-white/95 leading-relaxed font-light space-y-4">
                {c.worldText.split('\n').filter((t: string) => t.trim() !== '').map((paragraph: string, idx: number) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Footer Spacing / Summary Section */}
      <section className="py-12 bg-[var(--color-kea-navy)] text-white/60 text-center text-sm tracking-widest uppercase">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            <Info size={16} />
            <span>Keskin Emaye Akademisi Teknik Veri Merkezi</span>
          </div>
        </div>
      </section>
    </div>
  )
}
