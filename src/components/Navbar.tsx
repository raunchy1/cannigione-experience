"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

function NavLink({ href, label, scrolled }: { href: string; label: string; scrolled: boolean }) {
  return (
    <Link
      href={href}
      className={`nav-roll text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors ${
        scrolled ? "text-navy" : "text-white/90"
      }`}
    >
      <span className="nav-roll-default">{label}</span>
      <span className="nav-roll-hover text-sky">{label}</span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { href: "/la-flotta", label: t('nav_flotta') },
    { href: "/#destinazioni", label: t('nav_destinazioni') },
    { href: "/#come-funziona", label: t('nav_come_funziona') },
    { href: "/blog", label: t('nav_blog') },
    { href: "/contatti", label: t('nav_contatti') },
  ];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-[rgba(250,248,244,0.97)] backdrop-blur-[20px] border-b border-navy/[0.08] shadow-[0_2px_20px_rgba(10,22,40,0.06)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[60px] sm:h-[72px] md:h-[90px] flex items-center justify-between">
          <Link href="/" className="relative flex items-center">
            <Image
              src="/images/logo-transparent.png"
              alt="Cannigionexperience"
              height={90}
              width={200}
              className="transition-[filter] duration-400 h-[40px] sm:h-[50px] md:h-[70px] w-auto"
              style={{
                objectFit: "contain",
                objectPosition: "left center",
                filter: scrolled ? "none" : "brightness(0) invert(1)",
              }}
              priority
              unoptimized
            />
          </Link>

          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {links.map((l) => (
              <NavLink key={l.href} href={l.href} label={l.label} scrolled={scrolled} />
            ))}

            {/* Language Switcher */}
            <LanguageSwitcher scrolled={scrolled} />

            <Link
              href="/contatti"
              className="text-[12px] font-semibold tracking-[0.1em] uppercase px-7 py-2.5 transition-all duration-300 bg-sky text-white hover:bg-sky-dark"
            >
              {t('nav_prenota')}
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden relative z-[60] w-9 h-9 flex flex-col items-center justify-center gap-[5px]" aria-label="Menu">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`block h-[1.5px] w-6 rounded transition-all duration-300 ${
                open ? (i === 0 ? "rotate-45 translate-y-[6.5px] bg-white" : i === 1 ? "opacity-0" : "-rotate-45 -translate-y-[6.5px] bg-white")
                  : scrolled ? "bg-navy" : "bg-white"
              }`} />
            ))}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-navy flex flex-col items-center justify-center gap-7"
          >
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} className="mb-6">
              <Image
                src="/images/logo-transparent.png"
                alt="Cannigionexperience"
                height={100}
                width={220}
                style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
                unoptimized
              />
            </motion.div>
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.08 }}>
                <Link href={l.href} onClick={() => setOpen(false)} className="font-[Cormorant_Garamond] text-3xl sm:text-4xl italic text-white hover:text-sky transition-colors">{l.label}</Link>
              </motion.div>
            ))}
            
            {/* Mobile Language Switcher */}
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <LanguageSwitcher mobile />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <Link href="/contatti" onClick={() => setOpen(false)}
                className="mt-4 bg-sky text-white px-8 sm:px-10 py-3 font-[Cormorant_Garamond] text-xl sm:text-2xl italic hover:bg-sky-dark transition-colors inline-block">
                {t('nav_prenota')}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
