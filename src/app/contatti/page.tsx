"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

const WA_URL = "https://wa.me/393880496719?text=Ciao%2C%20vorrei%20informazioni%20sul%20noleggio%20barche%20a%20Cannigione";

export default function ContattiPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[35vh] min-h-[280px] flex items-end overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 to-navy" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-12 w-full">
          <motion.p
            className="text-[11px] font-[Jost] font-semibold tracking-[0.35em] uppercase text-sky mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          >
            CANNIGIONEXPERIENCE
          </motion.p>
          <motion.h1
            className="font-[Cormorant_Garamond] text-5xl md:text-6xl text-white font-light italic"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          >
            Parliamo
          </motion.h1>
        </div>
      </section>

      <section className="py-[100px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left — Info */}
            <motion.div {...fadeUp}>
              <h2 className="font-[Cormorant_Garamond] text-3xl sm:text-4xl text-navy font-light italic mb-8">
                Contattaci
              </h2>

              <div className="space-y-6 mb-10">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <MessageCircle size={22} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#aaa] mb-1">WhatsApp</p>
                    <p className="text-navy group-hover:text-sky transition-colors font-medium">+39 388 049 6719</p>
                  </div>
                </a>
                <a href="mailto:info@cannigionexperience.com" className="flex items-start gap-4 group">
                  <Mail size={22} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#aaa] mb-1">Email</p>
                    <p className="text-navy group-hover:text-sky transition-colors font-medium">info@cannigionexperience.com</p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <MapPin size={22} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#aaa] mb-1">Partenza</p>
                    <p className="text-navy font-medium">Via Lungomare A. Doria, 07021 Cannigione OT</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={22} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#aaa] mb-1">Stagione</p>
                    <p className="text-navy font-medium">Maggio — Ottobre</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-4 font-medium hover:bg-[#25D366]/90 transition-colors mb-3">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Scrivici su WhatsApp &rarr;
              </a>
              <p className="text-sm text-[#aaa] text-center">
                Rispondiamo entro poche ore
              </p>
            </motion.div>

            {/* Right — Form */}
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
              <h2 className="font-[Cormorant_Garamond] text-3xl sm:text-4xl text-navy font-light italic mb-8">
                Richiedi informazioni
              </h2>

              {sent ? (
                <div className="bg-white p-10 text-center border border-sky/20">
                  <p className="font-[Cormorant_Garamond] text-2xl text-navy mb-2">Richiesta inviata!</p>
                  <p className="text-[#aaa]">Ti risponderemo al pi&ugrave; presto.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Nome</label>
                      <input type="text" required className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder="Il tuo nome" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Email</label>
                      <input type="email" required className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder="La tua email" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Telefono</label>
                      <input type="tel" className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder="+39 ..." />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Tipo noleggio</label>
                      <select className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm text-[#555]">
                        <option value="">Seleziona...</option>
                        <option value="con-skipper">Con skipper</option>
                        <option value="senza-skipper">Senza skipper</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Data preferita</label>
                    <input type="date" className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#aaa] mb-1.5">Messaggio</label>
                    <textarea required rows={5} className="w-full px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors resize-none text-sm"
                      placeholder="Come possiamo aiutarti?" />
                  </div>
                  <button type="submit" className="w-full bg-sky text-white py-4 font-medium hover:bg-sky-dark transition-colors tracking-wide">
                    Invia richiesta &rarr;
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d9.5178!3d41.1320!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d94b3c5a5f5e5f%3A0x0!2zVmlhIEx1bmdvbWFyZSBBLiBEb3JpYSwgQ2FubmlnaW9uZQ!5e0!3m2!1sit!2sit!4v1"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
