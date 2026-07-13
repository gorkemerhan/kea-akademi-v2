'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Globe } from 'lucide-react'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/routing'

const navLinks = [
  { 
    nameKey: 'about', 
    href: '/hakkimizda',
    subItems: [
      { nameKey: 'about', href: '/hakkimizda' },
      { nameKey: 'mission', href: '/hakkimizda#misyon' },
      { nameKey: 'vision', href: '/hakkimizda#vizyon' },
    ]
  },
  { 
    nameKey: 'overview', 
    href: '/emaye-genel-bakis',
    subItems: [
      { nameKey: 'overview_about', href: '/emaye-genel-bakis#emaye-hakkinda' },
      { nameKey: 'overview_sector', href: '/emaye-genel-bakis#sektor-bilgileri' },
      { nameKey: 'overview_world', href: '/emaye-genel-bakis#dunyada-emaye' },
    ]
  },
  { nameKey: 'courses', href: '/egitimler' },
  { nameKey: 'model_fabrika', href: '/model-fabrika' },
  { nameKey: 'universities', href: '/universiteler' },
  { 
    nameKey: 'organization', 
    href: '/organizasyon',
    subItems: [
      { nameKey: 'org_chart', href: '/organizasyon#organizasyon-semasi' },
      { nameKey: 'rules', href: '/organizasyon#tuzuk' },
    ]
  },
  { nameKey: 'contact', href: '/iletisim' },
]

const labels: Record<string, Record<string, string>> = {
  tr: {
    about: 'Hakkımızda',
    kea_who: 'KEA Kimdir',
    kea_what: 'KEA Nedir',
    mission: 'Misyon',
    vision: 'Vizyon',
    overview: 'Emaye',
    overview_about: 'Emaye Nedir',
    overview_sector: 'Sektör Bilgileri',
    overview_world: 'Dünyada Emaye',
    courses: 'Eğitimler',
    model_fabrika: 'Model Fabrika',
    universities: 'Üniversiteler',
    organization: 'Organizasyon ve Tüzük',
    org_chart: 'Organizasyon Şeması',
    rules: 'Tüzük',
    apply: 'Uygula',
    contact: 'İletişim',
  },
  en: {
    about: 'About Us',
    kea_who: 'Who is KEA',
    kea_what: 'What is KEA',
    mission: 'Mission',
    vision: 'Vision',
    overview: 'Enamel',
    overview_about: 'What is Enamel',
    overview_sector: 'Sector Information',
    overview_world: 'Enamel in the World',
    courses: 'Courses',
    model_fabrika: 'Model Factory',
    universities: 'Universities',
    organization: 'Organization',
    org_chart: 'Organization Chart',
    rules: 'Rules & Charter',
    apply: 'Apply',
    contact: 'Contact',
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null)
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const t = (key: string) => labels[locale]?.[key] ?? labels['tr'][key] ?? key

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale })
  }

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#')
      if (pathname === path) {
        e.preventDefault()
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
          setHoveredItem(null)
          setIsOpen(false)
        }
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-4 z-50">
          <div className="py-1 transition-all duration-300 transform scale-[1.35] origin-left">
            <Image 
              src="/kea-logo.png" 
              alt="KEA Akademi Logo" 
              width={70} 
              height={70} 
              className="object-contain"
            />
          </div>
          <div className="flex flex-col justify-center ml-2">
            <span className={`text-3xl font-serif font-bold leading-none tracking-wide ${scrolled ? 'text-[var(--color-kea-navy)]' : 'text-white'}`}>
              KEA
            </span>
            <span className={`text-[0.65rem] md:text-xs font-semibold tracking-[0.2em] mt-1 ${scrolled ? 'text-[var(--color-kea-petrol)]' : 'text-white/80'}`}>
              KESKİN EMAYE AKADEMİSİ
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map((link) => (
            <div 
              key={link.nameKey}
              className="relative group py-4"
              onMouseEnter={() => setHoveredItem(link.nameKey)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {link.subItems ? (
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 font-medium whitespace-nowrap transition-colors hover:text-[var(--color-kea-orange)] ${
                    scrolled ? 'text-[var(--color-kea-navy)]' : 'text-white/90'
                  }`}
                >
                  {t(link.nameKey)}
                  <ChevronDown size={16} className="opacity-70 group-hover:rotate-180 transition-transform duration-300" />
                </Link>
              ) : (
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 font-medium whitespace-nowrap transition-colors hover:text-[var(--color-kea-orange)] ${
                    scrolled ? 'text-[var(--color-kea-navy)]' : 'text-white/90'
                  }`}
                >
                  {t(link.nameKey)}
                </Link>
              )}
              
              <AnimatePresence>
                {link.subItems && hoveredItem === link.nameKey && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 min-w-[260px] bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2"
                  >
                    {link.subItems.map((subItem) => (
                      <Link
                        key={subItem.nameKey}
                        href={subItem.href}
                        onClick={(e) => handleAnchorClick(e, subItem.href)}
                        className="block px-5 py-3 text-sm text-[var(--color-kea-navy)] hover:bg-[var(--color-kea-light)] hover:text-[var(--color-kea-orange)] transition-colors"
                      >
                        {t(subItem.nameKey)}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* Language Switcher */}
          <div className={`flex items-center gap-2 border-l pl-5 ml-1 ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
            <Globe size={16} className={scrolled ? 'text-gray-400' : 'text-white/60'} />
            <button 
              onClick={() => switchLocale('tr')}
              className={`text-sm font-bold transition-colors ${
                locale === 'tr' 
                  ? (scrolled ? 'text-[var(--color-kea-orange)]' : 'text-white')
                  : (scrolled ? 'text-gray-400 hover:text-[var(--color-kea-navy)]' : 'text-white/50 hover:text-white')
              }`}
            >
              TR
            </button>
            <span className={scrolled ? 'text-gray-300' : 'text-white/30'}>|</span>
            <button 
              onClick={() => switchLocale('en')}
              className={`text-sm font-bold transition-colors ${
                locale === 'en' 
                  ? (scrolled ? 'text-[var(--color-kea-orange)]' : 'text-white')
                  : (scrolled ? 'text-gray-400 hover:text-[var(--color-kea-navy)]' : 'text-white/50 hover:text-white')
              }`}
            >
              EN
            </button>
          </div>
        </nav>


        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden relative z-[100] p-4 -mr-4 cursor-pointer touch-manipulation transform-gpu ${scrolled || isOpen ? 'text-[var(--color-kea-navy)]' : 'text-white'}`}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setIsOpen(!isOpen)
          }}
          aria-label="Menü"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween' }}
              className="fixed inset-0 bg-white z-40 flex flex-col pt-32 px-8 overflow-y-auto"
            >
              {navLinks.map((link) => (
                <div key={link.nameKey} className="border-b border-gray-100 py-4">
                  <div className="flex justify-between items-center">
                    <Link
                      href={link.href}
                      className="text-2xl font-semibold text-[var(--color-kea-navy)] hover:text-[var(--color-kea-orange)] flex-grow"
                      onClick={() => setIsOpen(false)}
                    >
                      {t(link.nameKey)}
                    </Link>
                    {link.subItems && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedMobileItem(expandedMobileItem === link.nameKey ? null : link.nameKey);
                        }}
                        className="p-2"
                      >
                        <ChevronDown 
                          className={`text-[var(--color-kea-navy)] transition-transform ${expandedMobileItem === link.nameKey ? 'rotate-180' : ''}`} 
                        />
                      </button>
                    )}
                  </div>
                  
                  {link.subItems && expandedMobileItem === link.nameKey && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex flex-col gap-4 mt-4 pl-4 border-l-2 border-[var(--color-kea-orange)]"
                    >
                      {link.subItems.map((subItem) => (
                        <Link
                          key={subItem.nameKey}
                          href={subItem.href}
                          onClick={(e) => {
                            setIsOpen(false)
                            handleAnchorClick(e, subItem.href)
                          }}
                          className="text-lg text-gray-600 hover:text-[var(--color-kea-orange)]"
                        >
                          {t(subItem.nameKey)}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              {/* Mobile Language Switcher */}
              <div className="flex items-center gap-4 pt-6 mt-2">
                <Globe size={20} className="text-gray-400" />
                <button 
                  onClick={() => { switchLocale('tr'); setIsOpen(false) }}
                  className={`text-xl font-bold ${locale === 'tr' ? 'text-[var(--color-kea-orange)]' : 'text-gray-400'}`}
                >
                  Türkçe
                </button>
                <button 
                  onClick={() => { switchLocale('en'); setIsOpen(false) }}
                  className={`text-xl font-bold ${locale === 'en' ? 'text-[var(--color-kea-orange)]' : 'text-gray-400'}`}
                >
                  English
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  )
}
