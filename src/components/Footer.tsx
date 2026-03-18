"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const WA_URL = "https://wa.me/393880496719?text=Ciao%2C%20vorrei%20informazioni%20sul%20noleggio%20barche%20a%20Cannigione";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/60">
      {/* Top — large title */}
      <div className="pt-16 pb-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mb-4"
          style={{ padding: "20px 0" }}
        >
          <Image
            src="/images/logo-transparent.png"
            alt="Cannigionexperience"
            height={180}
            width={400}
            style={{
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
              opacity: 0.92,
            }}
            unoptimized
          />
        </motion.div>
        <p className="font-[Jost] text-[13px] text-sky tracking-wide mt-2">
          Pontile Albatros &middot; Cannigione &middot; Sardegna
        </p>
        <div className="w-[80px] h-px bg-sky mx-auto mt-8" />
      </div>

      {/* Middle — 3 columns */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-12 text-sm">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
              Contatti
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/70 hover:text-[#25D366] transition-colors mb-2"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              +39 388 049 6719
            </a>
            <a href="mailto:info@cannigionexperience.com" className="text-white/60 hover:text-sky transition-colors">
              info@cannigionexperience.com
            </a>
          </div>

          <div className="flex flex-col items-start md:items-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
              Esplora
            </p>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/la-flotta", label: "La Flotta" },
                { href: "/#destinazioni", label: "Destinazioni" },
                { href: "/#come-funziona", label: "Come Funziona" },
                { href: "/contatti", label: "Contatti" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="text-white/60 hover:text-sky transition-colors">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
              Orari
            </p>
            <p className="text-white/60 text-sm mb-1">Stagione: Maggio — Ottobre</p>
            <p className="text-white/40 text-xs">Disponibilit&agrave; su richiesta</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08] py-6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-white/25">
          <span>&copy; 2025 Cannigionexperience &middot; Tutti i diritti riservati</span>
        </div>
      </div>
    </footer>
  );
}
