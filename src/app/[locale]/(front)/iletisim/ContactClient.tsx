'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from 'react-icons/fa6'
import Image from 'next/image'

const content = {
  tr: {
    heroTitle: 'Bize Ulaşın',
    heroSub: 'Eğitimlerimiz hakkında detaylı bilgi almak veya işbirliği fırsatlarını değerlendirmek için bizimle iletişime geçebilirsiniz.',
    infoTitle: 'İletişim Bilgileri',
    phone: 'Telefon',
    email: 'E-Posta',
    address: 'Adres',
    addressDetail: '144. no:, İbrikdere, 6. Sk., 41255 Kartepe/Kocaeli',
    formTitle: 'Mesaj Gönderin',
    formName: 'Adınız Soyadınız',
    formEmail: 'E-Posta Adresiniz',
    formMessage: 'Mesajınız',
    formPlaceholderName: 'Ad Soyad',
    formPlaceholderEmail: 'ornek@email.com',
    formPlaceholderMessage: 'Size nasıl yardımcı olabiliriz?',
    formBtn: 'Gönder',
  },
  en: {
    heroTitle: 'Contact Us',
    heroSub: 'You can contact us to get detailed information about our trainings or to evaluate cooperation opportunities.',
    infoTitle: 'Contact Information',
    phone: 'Phone',
    email: 'E-Mail',
    address: 'Address',
    addressDetail: '144. no:, İbrikdere, 6. Sk., 41255 Kartepe/Kocaeli',
    formTitle: 'Send a Message',
    formName: 'Your Name',
    formEmail: 'Your E-Mail Address',
    formMessage: 'Your Message',
    formPlaceholderName: 'Full Name',
    formPlaceholderEmail: 'example@email.com',
    formPlaceholderMessage: 'How can we help you?',
    formBtn: 'Send',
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

interface ContactClientProps {
  locale: 'tr' | 'en';
  contactData: ContactData | null;
}

export default function ContactClient({ locale, contactData }: ContactClientProps) {
  const c = content[locale] ?? content.tr

  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('loading')
    
    const formData = new FormData(e.currentTarget)
    // Add the hidden form-name field that Netlify requires for AJAX submissions
    formData.append('form-name', 'contact-page')

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as any).toString()
      })
      
      if (response.ok) {
        setFormStatus('success')
        ;(e.target as HTMLFormElement).reset()
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    }
  }

  // Use sanity data if available, otherwise fallback to defaults
  const displayPhone = contactData?.phoneNumber || '—'
  const displayEmail = contactData?.emailAddress || 'info@keskinenamelacademy.com.tr'

  return (
    <div className="bg-[var(--color-kea-light)] min-h-screen">
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-[var(--color-kea-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-kea-navy)]/95 to-[var(--color-kea-petrol)]/90 z-10" />
        <div className="absolute inset-0 bg-[url('/images/contact-building.png')] bg-cover bg-center" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            {c.heroTitle}
          </motion.h1>
          <div className="w-24 h-1 bg-[var(--color-kea-orange)] mx-auto mb-6" />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl opacity-80 max-w-2xl mx-auto"
          >
            {c.heroSub}
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-8 -mt-10 relative z-30 mb-24">
        <div className="grid md:grid-cols-2 gap-0 max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
          
          {/* İletişim Bilgileri */}
          <div className="bg-[var(--color-kea-navy)] p-12 md:p-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
               <Image src="/images/contact-building.png" alt="Background" fill className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-[var(--color-kea-navy)]/80 backdrop-blur-sm" />
            
            <h2 className="text-3xl font-serif font-bold mb-10 relative z-10">{c.infoTitle}</h2>
            
            <div className="space-y-10 relative z-10">
              <div className="flex items-start gap-6 group">
                <div className="bg-[var(--color-kea-orange)] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg mb-1">{c.phone}</h3>
                  <p className="opacity-70 text-lg">{displayPhone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="bg-[var(--color-kea-petrol)] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <Mail size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg mb-1">{c.email}</h3>
                  <p className="opacity-70 text-lg break-all">{displayEmail}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="bg-[var(--color-kea-pink)] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg mb-1">{c.address}</h3>
                  <p className="opacity-70 text-lg leading-relaxed">
                    {c.addressDetail}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-white/10 flex gap-4 relative z-10">
              {contactData?.instagram && (
                <a href={contactData.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[var(--color-kea-navy)] transition-all">
                  <FaInstagram size={22} />
                </a>
              )}
              {contactData?.linkedin && (
                <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[var(--color-kea-navy)] transition-all">
                  <FaLinkedin size={22} />
                </a>
              )}
              {contactData?.facebook && (
                <a href={contactData.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[var(--color-kea-navy)] transition-all">
                  <FaFacebook size={22} />
                </a>
              )}
              {contactData?.youtube && (
                <a href={contactData.youtube} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[var(--color-kea-navy)] transition-all">
                  <FaYoutube size={22} />
                </a>
              )}
              {/* Eski Statik Linkler (Eğer Sanity'den gelmezse diye boş bırakmıyoruz, veya tamamen silebiliriz. Tamamen Sanity'e bağladığımız için gizliyoruz) */}
              {!contactData?.instagram && !contactData?.linkedin && !contactData?.facebook && !contactData?.youtube && (
                <p className="text-white/50 text-sm italic">Sosyal medya hesapları yakında eklenecektir.</p>
              )}
            </div>
          </div>

          {/* İletişim Formu */}
          <div className="p-12 md:p-16">
            <h2 className="text-3xl font-serif font-bold text-[var(--color-kea-navy)] mb-8">{c.formTitle}</h2>
            
            {formStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 text-green-700 p-8 rounded-2xl text-center border border-green-100"
              >
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Mesajınız Alındı!</h3>
                <p>En kısa sürede sizinle iletişime geçeceğiz. İlginiz için teşekkür ederiz.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full text-sm font-bold hover:bg-green-700 transition-colors"
                >
                  Yeni Mesaj Gönder
                </button>
              </motion.div>
            ) : (
              <form 
                name="contact-page" 
                method="POST" 
                data-netlify="true" 
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact-page" />
                <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">{c.formName}</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[var(--color-kea-orange)]/10 focus:border-[var(--color-kea-orange)] transition-all"
                    placeholder={c.formPlaceholderName}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">{c.formEmail}</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[var(--color-kea-petrol)]/10 focus:border-[var(--color-kea-petrol)] transition-all"
                    placeholder={c.formPlaceholderEmail}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">{c.formMessage}</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[var(--color-kea-navy)]/10 focus:border-[var(--color-kea-navy)] transition-all resize-none"
                  placeholder={c.formPlaceholderMessage}
                ></textarea>
              </div>
              
              {formStatus === 'error' && (
                <p className="text-red-500 text-sm font-bold">Bir hata oluştu, lütfen daha sonra tekrar deneyin.</p>
              )}

              <button 
                type="submit"
                disabled={formStatus === 'loading'}
                className="w-full py-5 bg-[var(--color-kea-orange)] hover:bg-[#e67300] text-white font-bold rounded-2xl transition-all hover:scale-[1.02] shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100"
              >
                {formStatus === 'loading' ? 'Gönderiliyor...' : c.formBtn} <Send size={20} />
              </button>
            </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
