"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Review {
  name: string;
  stars: number;
  text: string;
  date: string;
  location: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const iv = setInterval(() => {
      setDirection(1);
      setIdx((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(iv);
  }, [reviews.length]);

  const prev = () => {
    setDirection(-1);
    setIdx((i) => (i - 1 + reviews.length) % reviews.length);
  };
  const next = () => {
    setDirection(1);
    setIdx((i) => (i + 1) % reviews.length);
  };

  // Show 1 on mobile, 2 on desktop — we use current + next for desktop
  const current = reviews[idx];
  const nextReview = reviews[(idx + 1) % reviews.length];

  return (
    <div>
      {/* Score display */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
      >
        <p className="font-[Cormorant_Garamond] text-[120px] text-navy font-light leading-none">
          5.0
        </p>
        <div className="flex items-center justify-center gap-1 mt-2 mb-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="text-sky text-[24px]">{"\u2605"}</span>
          ))}
        </div>
        <p className="text-[13px] font-[Jost] text-[#888]">
          Basato su 30 recensioni &middot; Google
        </p>
      </motion.div>

      {/* Carousel */}
      <div className="relative">
        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-14 z-10 w-10 h-10 flex items-center justify-center text-navy/30 hover:text-sky transition-colors"
          aria-label="Recensione precedente"
        >
          <ChevronLeft size={24} strokeWidth={1} />
        </button>
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-14 z-10 w-10 h-10 flex items-center justify-center text-navy/30 hover:text-sky transition-colors"
          aria-label="Recensione successiva"
        >
          <ChevronRight size={24} strokeWidth={1} />
        </button>

        {/* Cards */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={idx}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.5, ease }}
              className="grid md:grid-cols-2 gap-6"
            >
              {/* Card 1 — always visible */}
              <ReviewCard review={current} />
              {/* Card 2 — hidden on mobile */}
              <div className="hidden md:block">
                <ReviewCard review={nextReview} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > idx ? 1 : -1); setIdx(i); }}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                i === idx ? "bg-sky" : "bg-navy/15"
              }`}
              aria-label={`Vai alla recensione ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Google link */}
      <div className="text-center mt-10">
        <a
          href="https://www.google.com/maps/search/Cannigionexperience+Cannigione"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-[Jost] font-semibold tracking-[0.08em] uppercase text-sky hover:text-navy transition-colors relative group"
        >
          Leggi tutte le recensioni su Google &rarr;
          <span className="absolute bottom-0 left-0 w-0 h-px bg-sky group-hover:w-full transition-all duration-300" />
        </a>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="relative bg-white border border-navy/[0.08] p-10 rounded-[2px]">
      {/* Decorative quote */}
      <span className="absolute top-4 left-6 font-[Cormorant_Garamond] text-[100px] text-sky/[0.12] leading-none select-none pointer-events-none">
        {"\u201C"}
      </span>

      <div className="relative z-10">
        <p className="font-[Cormorant_Garamond] italic text-[22px] text-navy leading-[1.6] mb-6 min-h-[100px]">
          {"\u201C"}{review.text}{"\u201D"}
        </p>

        <div className="w-[40px] h-px bg-sky mb-5" />

        <div className="flex items-end justify-between">
          <div>
            <p className="font-[Jost] font-bold text-[14px] text-navy">{review.name}</p>
            <p className="font-[Jost] text-[12px] text-[#888]">{review.location}</p>
            <div className="flex gap-0.5 mt-1">
              {Array.from({ length: review.stars }).map((_, i) => (
                <span key={i} className="text-sky text-[14px]">{"\u2605"}</span>
              ))}
            </div>
          </div>
          <p className="font-[Jost] text-[11px] text-[#aaa]">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
