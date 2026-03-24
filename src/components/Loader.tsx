"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Elegant boat line art SVG for the loader
const BoatEtching = () => (
  <svg
    viewBox="0 0 200 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[280px] md:w-[400px] h-auto"
  >
    {/* Hull outline */}
    <path
      d="M10 45 Q30 55 100 55 Q170 55 190 45 L185 40 Q165 48 100 48 Q35 48 15 40 Z"
      stroke="currentColor"
      strokeWidth="0.8"
      fill="none"
    />
    {/* Main deck line */}
    <path
      d="M20 38 Q50 42 100 42 Q150 42 180 38"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
    />
    {/* Cabin structure */}
    <path
      d="M50 38 L55 25 L120 25 L125 38"
      stroke="currentColor"
      strokeWidth="0.6"
      fill="none"
    />
    {/* Upper deck/cabin top */}
    <path
      d="M60 25 L65 18 L110 18 L115 25"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
    />
    {/* Windshield */}
    <path
      d="M115 25 L120 28 L125 38"
      stroke="currentColor"
      strokeWidth="0.4"
      fill="none"
    />
    {/* Antenna/mast */}
    <line x1="130" y1="25" x2="130" y2="8" stroke="currentColor" strokeWidth="0.4" />
    <line x1="128" y1="12" x2="135" y2="10" stroke="currentColor" strokeWidth="0.3" />
    {/* Detail lines on hull */}
    <line x1="40" y1="45" x2="160" y2="45" stroke="currentColor" strokeWidth="0.3" />
    <line x1="30" y1="50" x2="170" y2="50" stroke="currentColor" strokeWidth="0.3" />
    {/* Windows on cabin */}
    <rect x="70" y="28" width="15" height="6" stroke="currentColor" strokeWidth="0.3" fill="none" />
    <rect x="90" y="28" width="15" height="6" stroke="currentColor" strokeWidth="0.3" fill="none" />
    {/* Water ripples */}
    <path
      d="M5 52 Q15 50 25 52 Q35 54 45 52"
      stroke="currentColor"
      strokeWidth="0.3"
      fill="none"
      opacity="0.5"
    />
    <path
      d="M155 52 Q165 50 175 52 Q185 54 195 52"
      stroke="currentColor"
      strokeWidth="0.3"
      fill="none"
      opacity="0.5"
    />
  </svg>
);

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("cnx-loaded")) {
      setLoading(false);
      return;
    }

    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          sessionStorage.setItem("cnx-loaded", "1");
          setTimeout(() => setLoading(false), 600);
          return 100;
        }
        return Math.min(p + Math.random() * 15 + 3, 100);
      });
    }, 100);
    return () => clearInterval(iv);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-navy z-[99999] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Boat etching */}
            <div className="text-white/80 mb-8">
              <BoatEtching />
            </div>

            {/* Brand name */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-[Cormorant_Garamond] italic text-[28px] md:text-[36px] text-white font-light tracking-wide mb-12"
            >
              Cannigionexperience
            </motion.h1>

            {/* Progress bar */}
            <div className="w-[200px] h-[1px] bg-white/15 relative overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full bg-sky"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.2, ease: "linear" }}
              />
            </div>

            {/* Progress percentage */}
            <motion.p
              className="font-[Jost] text-[11px] text-white/30 mt-4 tracking-[0.15em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {Math.round(Math.min(progress, 100))}%
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
