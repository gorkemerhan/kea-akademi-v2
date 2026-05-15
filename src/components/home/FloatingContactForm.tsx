'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, CheckCircle2 } from 'lucide-react'
import { useLocale } from 'next-intl'
import { usePathname } from '@/i18n/routing'

const content = {
  tr: {
    btnText: 'Hemen Başvurun',
    title: 'Hızlı Başvuru',
    sub: 'Eğitim programlarımız için bilgilerinizi bırakın, sizi arayalım.',
    name: 'Adınız Soyadınız',
    email: 'E-Posta Adresiniz',
    message: 'Mesajınız',
    namePl: 'Ad Soyad',
    emailPl: 'ornek@email.com',
    messagePl: 'Hangi eğitim modülüyle ilgileniyorsunuz?',
    submit: 'Başvuruyu Gönder',
    successTitle: 'Başvurunuz Alındı!',
    successMsg: 'İlginiz için teşekkür ederiz. Uzman eğitim danışmanlarımız en kısa sürede sizinle iletişime geçecektir.',
  },
  en: {
    btnText: 'Apply Now',
    title: 'Quick Application',
    sub: 'Leave your details for our training programs, and we will contact you.',
    name: 'Full Name',
    email: 'E-Mail Address',
    message: 'Your Message',
    namePl: 'Full Name',
    emailPl: 'example@email.com',
    messagePl: 'Which training module are you interested in?',
    submit: 'Submit Application',
    successTitle: 'Application Received!',
    successMsg: 'Thank you for your interest. Our expert training consultants will contact you as soon as possible.',
  }
}

export default function FloatingContactForm() {
  const locale = useLocale() as 'tr' | 'en'
  const pathname = usePathname()
  const c = content[locale] ?? content.tr
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formDataObj = new FormData()
    formDataObj.append('form-name', 'floating-contact')
    formDataObj.append('name', formData.name)
    // Map email input to 'phone' field name since our html schema uses 'phone' for the floating form, or we can just send it as 'email' and Netlify will capture it dynamically.
    formDataObj.append('email', formData.email)
    formDataObj.append('message', formData.message)

    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataObj as any).toString()
      })
      
      setIsSubmitted(true)
      setTimeout(() => {
        setIsOpen(false)
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({ name: '', email: '', message: '' })
        }, 500)
      }, 3000)
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (pathname === '/iletisim' || pathname === '/contact') return null

  return (
    <div className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2.5rem)] md:w-96 bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden mb-4 origin-bottom-right"
          >
            {/* Header */}
            <div className="bg-[var(--color-kea-navy)] p-6 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-kea-orange)] rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
              <div className="flex justify-between items-center relative z-10 mb-2">
                <h3 className="font-serif font-bold text-xl">{c.title}</h3>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-xs text-white/80 leading-relaxed relative z-10">
                {c.sub}
              </p>
            </div>

            {/* Content Body */}
            <div className="p-6">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-16 h-16 bg-[var(--color-kea-green)]/10 text-[var(--color-kea-green)] rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <h4 className="font-bold text-lg text-[var(--color-kea-navy)]">{c.successTitle}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                    {c.successMsg}
                  </p>
                </motion.div>
              ) : (
                <form name="floating-contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="form-name" value="floating-contact" />
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 ml-1">{c.name}</label>
                    <input 
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={c.namePl}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-kea-orange)]/20 focus:border-[var(--color-kea-orange)] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 ml-1">{c.email}</label>
                    <input 
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={c.emailPl}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-kea-orange)]/20 focus:border-[var(--color-kea-orange)] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 ml-1">{c.message}</label>
                    <textarea 
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={c.messagePl}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-kea-orange)]/20 focus:border-[var(--color-kea-orange)] transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[var(--color-kea-orange)] hover:bg-[#e67300] text-white font-bold text-sm rounded-xl transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {isSubmitting ? 'Gönderiliyor...' : c.submit} <Send size={14} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-[var(--color-kea-orange)] hover:bg-[#e67300] text-white px-5 py-3.5 md:px-6 md:py-4 rounded-full font-bold shadow-[0_8px_40px_rgba(245,124,0,0.15)] hover:shadow-[0_12px_50px_rgba(245,124,0,0.25)] transition-all duration-300 group"
      >
        <div className="relative">
          <MessageCircle size={22} className="transition-transform group-hover:rotate-12" />
          {/* Subtle pulse dot */}
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full" />
        </div>
        <span className="text-sm md:text-base tracking-wide">{c.btnText}</span>
      </motion.button>
    </div>
  )
}
