'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

interface Review {
  id: number
  name: string
  country: string
  flag: string
  rating: number
  date: string
  text: string
  source: string
}

export default function GoogleReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [active, setActive] = useState(0)
  const { lang } = useLanguage()

  useEffect(() => {
    fetch('/api/reviews')
      .then(r => r.json())
      .then(data => setReviews(data))
  }, [])

  // Auto advance
  useEffect(() => {
    if (reviews.length === 0) return
    const timer = setInterval(() => {
      setActive(a => (a + 1) % reviews.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [reviews.length])

  const labels = {
    it: { basedOn: 'Basato su', reviews: 'recensioni', google: 'Google' },
    en: { basedOn: 'Based on', reviews: 'reviews', google: 'Google' },
    de: { basedOn: 'Basierend auf', reviews: 'Bewertungen', google: 'Google' },
  }

  const l = labels[lang]

  return (
    <section className="bg-warm py-20 md:py-24">
      {/* Score header */}
      <div className="text-center mb-16">
        <p className="font-cormorant italic font-light text-[120px] text-navy leading-none mb-2">
          5.0
        </p>
        <div className="flex justify-center gap-1 mb-3">
          {[1,2,3,4,5].map(i => (
            <span key={i} className="text-sky text-[28px]">★</span>
          ))}
        </div>
        <p className="font-jost text-sm text-navy/50">
          {l.basedOn} 30 {l.reviews} · {l.google}
        </p>
        
        {/* Google + TripAdvisor badges */}
        <div className="flex justify-center gap-3 mt-5 flex-wrap px-4">
          <a
            href="https://www.google.com/maps/search/Cannigionexperience+Cannigione"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-navy/10 bg-white text-navy font-jost text-xs hover:border-sky/30 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google 5.0 ★
          </a>
          <a
            href="https://www.tripadvisor.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-navy/10 bg-white text-navy font-jost text-xs hover:border-[#00AA6C]/30 transition-colors"
          >
            <span className="text-[#00AA6C] font-bold text-sm">●</span>
            TripAdvisor ★★★★★
          </a>
        </div>
      </div>

      {/* Reviews carousel */}
      <div className="max-w-3xl mx-auto px-5">
        <AnimatePresence mode="wait">
          {reviews[active] && (
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-12 relative mb-8"
            >
              {/* Quote mark */}
              <span className="absolute top-4 left-6 font-cormorant text-[120px] text-sky/10 leading-none italic">
                &ldquo;
              </span>

              {/* Source badge */}
              <div className={`absolute top-5 right-5 px-3 py-1 font-jost text-[10px] tracking-wider ${
                reviews[active].source === 'Google'
                  ? 'bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20'
                  : 'bg-[#00AA6C]/10 text-[#00AA6C] border border-[#00AA6C]/20'
              }`}>
                ✓ {reviews[active].source}
              </div>

              {/* Stars */}
              <div className="mb-4">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="text-sky text-base">★</span>
                ))}
              </div>

              {/* Review text */}
              <p className="font-cormorant italic font-normal text-[22px] text-navy leading-relaxed mb-6 relative z-10">
                &ldquo;{reviews[active].text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-navy/5 pt-5">
                <div className="w-11 h-11 rounded-full bg-sky flex items-center justify-center font-jost text-base text-white font-medium">
                  {reviews[active].name.charAt(0)}
                </div>
                <div>
                  <p className="font-jost text-sm font-semibold text-navy">
                    {reviews[active].flag} {reviews[active].name}
                  </p>
                  <p className="font-jost text-xs text-navy/40">
                    {reviews[active].country} · {reviews[active].date}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="h-2 transition-all duration-300"
              style={{
                width: i === active ? 24 : 8,
                background: i === active ? '#0EA5E9' : 'rgba(10,22,40,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
