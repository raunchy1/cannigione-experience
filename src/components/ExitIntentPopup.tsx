'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false)
  const [hasShown, setHasShown] = useState(false)
  const { lang } = useLanguage()

  useEffect(() => {
    // Don't show if already shown in this session
    if (typeof window !== 'undefined' && sessionStorage.getItem('exitPopupShown')) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !hasShown) {
        setShow(true)
        setHasShown(true)
        sessionStorage.setItem('exitPopupShown', 'true')
      }
    }

    // Mobile: show after 40 seconds of inactivity
    let mobileTimer: NodeJS.Timeout
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    if (isMobile) {
      mobileTimer = setTimeout(() => {
        if (!hasShown) {
          setShow(true)
          setHasShown(true)
          sessionStorage.setItem('exitPopupShown', 'true')
        }
      }, 40000)
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      clearTimeout(mobileTimer)
    }
  }, [hasShown])

  const content = {
    it: {
      label: "ASPETTA UN MOMENTO",
      title: "Prima di andare...",
      subtitle: "Scrivici su WhatsApp per un preventivo personalizzato gratuito.",
      body: "Natale risponde entro pochi minuti. Nessun impegno.",
      cta: "Scrivici su WhatsApp →",
      close: "No grazie, vado via",
    },
    en: {
      label: "WAIT A MOMENT",
      title: "Before you go...",
      subtitle: "Write us on WhatsApp for a free personalised quote.",
      body: "Natale replies within minutes. No commitment.",
      cta: "Write us on WhatsApp →",
      close: "No thanks, I'll leave",
    },
    de: {
      label: "EINEN MOMENT NOCH",
      title: "Bevor du gehst...",
      subtitle: "Schreib uns auf WhatsApp für ein kostenloses individuelles Angebot.",
      body: "Natale antwortet innerhalb weniger Minuten. Kein Engagement.",
      cta: "WhatsApp schreiben →",
      close: "Nein danke, ich gehe",
    }
  }

  const c = content[lang]
  const waUrl = `https://wa.me/393880496719?text=${encodeURIComponent(
    lang === 'it' ? 'Ciao Natale, vorrei un preventivo per un\'escursione!'
    : lang === 'en' ? 'Hi Natale, I would like a quote for an excursion!'
    : 'Hallo Natale, ich möchte ein Angebot für einen Ausflug!'
  )}`

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[99990] flex items-center justify-center p-5"
          style={{ background: 'rgba(10,22,40,0.75)' }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
            className="bg-navy max-w-[480px] w-full p-10 md:p-12 relative"
            style={{ borderTop: '3px solid #0EA5E9' }}
          >
            {/* Close button */}
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={16} className="text-white" />
            </button>

            {/* Boat icon */}
            <div className="text-center mb-6">
              <span className="text-5xl">⚓</span>
            </div>

            {/* Label */}
            <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-sky text-center mb-3">
              {c.label}
            </p>

            {/* Title */}
            <h2 className="font-cormorant italic font-light text-[42px] text-white text-center leading-tight mb-4">
              {c.title}
            </h2>

            {/* Subtitle */}
            <p className="font-jost text-base text-white/75 text-center leading-relaxed mb-2">
              {c.subtitle}
            </p>

            {/* Body */}
            <p className="font-jost text-[13px] text-white/40 text-center mb-8">
              {c.body}
            </p>

            {/* Rating */}
            <div className="flex justify-center items-center gap-2 mb-7">
              <span className="text-sky text-lg">
                ★★★★★
              </span>
              <span className="font-jost text-xs text-white/50">
                5.0 Google · 30 {lang === 'it' ? 'recensioni' : lang === 'de' ? 'Bewertungen' : 'reviews'}
              </span>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] text-white py-4 text-center font-jost text-[13px] font-semibold tracking-[0.1em] uppercase mb-3 hover:bg-[#1da851] transition-colors"
            >
              {c.cta}
            </a>

            {/* Close link */}
            <button
              onClick={() => setShow(false)}
              className="block w-full bg-transparent font-jost text-xs text-white/30 hover:text-white/50 cursor-pointer py-2 underline"
            >
              {c.close}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
