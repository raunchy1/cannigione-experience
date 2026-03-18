"use client";

import { motion } from "framer-motion";

const text =
  "CLUBMAN 30 \u00B7 2 x 300 HP \u00B7 40+ NODI \u00B7 ANNO 2026 \u00B7 BAGNO A BORDO \u00B7 ESCLUSIVA \u00B7 DA \u20AC700 \u00B7 ARCIPELAGO DI LA MADDALENA \u00B7 COSTA SMERALDA \u00B7 ";

export default function Marquee() {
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
