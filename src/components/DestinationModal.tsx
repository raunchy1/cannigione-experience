"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const ease = [0.16, 1, 0.3, 1] as const;

interface Props {
  destination: string;
  onClose: () => void;
}

export default function DestinationModal({ destination, onClose }: Props) {
  const { t, lang } = useLanguage();

  /* eslint-disable react-hooks/rules-of-hooks */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);
  /* eslint-enable react-hooks/rules-of-hooks */

  // Get destination-specific content based on the destination key
  const getLabel = () => {
    switch (destination) {
      case 'budelli': return t('modal_legendary');
      case 'santamaria': return t('modal_hidden');
      case 'caprera': return t('modal_pristine');
      case 'coticcio': return t('modal_caribbean');
      default: return t('modal_label');
    }
  };

  const destKey = destination.toLowerCase();
  const hookKey = `dest_${destKey}_hook` as const;
  const subKey = `dest_${destKey}_subtitle` as const;
  const body1Key = `dest_${destKey}_body_1` as const;
  const body2Key = `dest_${destKey}_body_2` as const;
  const body3Key = `dest_${destKey}_body_3` as const;
  const feature1Key = `dest_${destKey}_feature_1` as const;
  const feature2Key = `dest_${destKey}_feature_2` as const;
  const feature3Key = `dest_${destKey}_feature_3` as const;
  const ctaKey = `dest_${destKey}_cta` as const;
  const waKey = `dest_${destKey}_wa` as const;

  const images: Record<string, string> = {
    maddalena: "/images/destinations/maddalena.webp",
    spargi: "/images/destinations/spargi.jpeg",
    budelli: "/images/destinations/budelli.jpg",
    santamaria: "/images/destinations/santamaria.jpg",
    caprera: "/images/destinations/caprera.webp",
    coticcio: "/images/destinations/coticcio.jpg",
  };

  const waText = t(waKey) || (lang === 'it' 
    ? `Ciao, vorrei prenotare un'escursione a ${destination}`
    : lang === 'en' ? `Hi, I'd like to book an excursion to ${destination}`
    : `Hallo, ich möchte einen Ausflug nach ${destination} buchen`
  );

  const waUrl = `https://wa.me/393880496719?text=${encodeURIComponent(waText)}`;
  const image = images[destination] || images.maddalena;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[9990] flex items-center justify-center p-3 sm:p-4 md:p-6"
        style={{ background: "rgba(10,22,40,0.7)" }}
      >
        <motion.div
          initial={{ scale: 0.93, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.93, opacity: 0, y: 20 }}
          transition={{ duration: 0.45, ease }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-[980px] max-h-[90vh] overflow-hidden grid grid-cols-1 md:grid-cols-2 relative"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 sm:top-5 right-4 sm:right-5 w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-white flex items-center justify-center z-10 shadow-md hover:shadow-lg transition-shadow"
          >
            <X size={16} className="text-navy" />
          </button>

          {/* LEFT — Image */}
          <div
            className="hidden md:block min-h-[500px] kenburns-bg"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* RIGHT — Content */}
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 overflow-y-auto flex flex-col justify-center gap-4 sm:gap-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[9px] sm:text-[10px] font-[Jost] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-sky"
            >
              {getLabel()}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-[Cormorant_Garamond] italic font-light text-[clamp(24px,3.5vw,42px)] text-navy leading-[1.15]"
            >
              {t(hookKey)}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[14px] sm:text-[15px] font-[Jost] text-sky font-medium"
            >
              {t(subKey)}
            </motion.p>

            <div className="w-[40px] sm:w-[50px] h-px bg-sky" />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <p className="text-[14px] sm:text-[15px] font-[Jost] leading-[1.8] sm:leading-[1.85] text-[#3A3A3A] mb-3 sm:mb-3.5">
                {t(body1Key)}
              </p>
              <p className="text-[14px] sm:text-[15px] font-[Jost] leading-[1.8] sm:leading-[1.85] text-[#3A3A3A] mb-3 sm:mb-3.5">
                {t(body2Key)}
              </p>
              <p className="text-[14px] sm:text-[15px] font-[Jost] leading-[1.8] sm:leading-[1.85] text-[#3A3A3A]">
                {t(body3Key)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              <span className="border border-sky text-sky-dark px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-[12px] font-[Jost]">
                {t(feature1Key)}
              </span>
              <span className="border border-sky text-sky-dark px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-[12px] font-[Jost]">
                {t(feature2Key)}
              </span>
              <span className="border border-sky text-sky-dark px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-[12px] font-[Jost]">
                {t(feature3Key)}
              </span>
            </motion.div>

            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="block w-full bg-sky text-white text-center py-4 sm:py-4.5 font-[Jost] text-[12px] sm:text-[13px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors mt-2"
            >
              {t(ctaKey)} &rarr;
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
