'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from 'react-icons/fa6'

const content = {
  tr: {
    desc: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi. Uygulamalı eğitim modelleri ve güçlü üniversite işbirlikleriyle sektöre yön veriyoruz.",
    quickMenu: 'Hızlı Menü',
    about: 'Hakkımızda',
    courses: 'Eğitim Programlarımız',
    model_fabrika: 'Model Fabrika',
    universities: 'Üniversite İşbirlikleri',
    organization: 'Organizasyon Şeması ve Tüzük',
    contact: 'İletişim',
    location: '144. no:, İbrikdere, 6. Sk., 41255 Kartepe/Kocaeli',
    copyright: 'Keskin Emaye Akademisi. Tüm hakları saklıdır.',
  },
  en: {
    desc: "The leading enamel training academy in Turkey and the world. We shape the sector with applied training models and strong university collaborations.",
    quickMenu: 'Quick Menu',
    about: 'About Us',
    courses: 'Courses',
    model_fabrika: 'Model Factory',
    universities: 'University Collaborations',
    organization: 'Organization Chart & Rules',
    contact: 'Contact',
    location: '144. no:, İbrikdere, 6. Sk., 41255 Kartepe/Kocaeli',
    copyright: 'Keskin Enamel Academy. All rights reserved.',
  }
}

interface ContactData {
  phoneNumber?: string;
  emailAddress?: string;
  instagram?: string;
  linkedin?: string;
  facebook?: string;
  youtube?: string;
}

interface FooterProps {
  contactData?: ContactData | null;
}

export default function Footer({ contactData }: FooterProps) {
  const locale = useLocale() as 'tr' | 'en'
  const c = content[locale] ?? content.tr

  const displayPhone = contactData?.phoneNumber || '-'
  const displayEmail = contactData?.emailAddress || 'info@keskinenamelacademy.com.tr'

  return (
    <footer className="bg-[var(--color-kea-navy)] text-white/80 py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-serif font-bold text-white mb-4">
              Keskin Emaye <span className="text-[var(--color-kea-orange)]">Akademisi</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed">
              {c.desc}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{c.quickMenu}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/hakkimizda" className="hover:text-[var(--color-kea-orange)] transition-colors">{c.about}</Link></li>
              <li><Link href="/egitimler" className="hover:text-[var(--color-kea-orange)] transition-colors">{c.courses}</Link></li>
              <li><Link href="/model-fabrika" className="hover:text-[var(--color-kea-orange)] transition-colors">{c.model_fabrika}</Link></li>
              <li><Link href="/universiteler" className="hover:text-[var(--color-kea-orange)] transition-colors">{c.universities}</Link></li>
              <li><Link href="/organizasyon" className="hover:text-[var(--color-kea-orange)] transition-colors">{c.organization}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{c.contact}</h3>
            <ul className="space-y-2 text-sm">
              <li>{displayEmail}</li>
              <li>{displayPhone}</li>
              <li>{c.location}</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">&copy; {new Date().getFullYear()} {c.copyright}</p>
          <div className="flex gap-4">
            {contactData?.instagram && (
              <a href={contactData.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[var(--color-kea-orange)] transition-colors">
                <FaInstagram size={26} />
              </a>
            )}
            {contactData?.linkedin && (
              <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[var(--color-kea-orange)] transition-colors">
                <FaLinkedin size={26} />
              </a>
            )}
            {contactData?.facebook && (
              <a href={contactData.facebook} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[var(--color-kea-orange)] transition-colors">
                <FaFacebook size={26} />
              </a>
            )}
            {contactData?.youtube && (
              <a href={contactData.youtube} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[var(--color-kea-orange)] transition-colors">
                <FaYoutube size={26} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
