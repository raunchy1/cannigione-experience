"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function Marquee() {
  const { t } = useLanguage();
  const text = t('marquee');

  return (
    <div className="overflow-hidden bg-navy" style={{ height: 70 }}>
      <motion.div
        className="flex items-center whitespace-nowrap h-full"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-[Cormorant_Garamond] italic text-[28px] text-sky tracking-[0.05em] pr-4"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
