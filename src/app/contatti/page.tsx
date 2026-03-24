"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

export default function ContattiPage() {
  const { t, lang } = useLanguage();
  const [sent, setSent] = useState(false);

  const WA_URL = `https://wa.me/393880496719?text=${encodeURIComponent(
    lang === 'it' 
      ? "Ciao, vorrei informazioni sul noleggio barche a Cannigione"
      : "Hi, I'd like information about boat rental in Cannigione"
  )}`;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[30vh] sm:h-[35vh] min-h-[220px] sm:min-h-[280px] flex items-end overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 to-navy" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 w-full">
          <motion.p
            className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.3em] sm:tracking-[0.35em] uppercase text-sky mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          >
            {t('contact_hero_label')}
          </motion.p>
          <motion.h1
            className="font-[Cormorant_Garamond] text-4xl sm:text-5xl md:text-6xl text-white font-light italic"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          >
            {t('contact_title')}
          </motion.h1>
        </div>
      </section>

      <section className="py-[60px] sm:py-[80px] lg:py-[100px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
            {/* Left — Info */}
            <motion.div {...fadeUp}>
              <h2 className="font-[Cormorant_Garamond] text-2xl sm:text-3xl md:text-4xl text-navy font-light italic mb-6 sm:mb-8">
                {t('contact_get_in_touch')}
              </h2>

              <div className="space-y-5 sm:space-y-6 mb-8 sm:mb-10">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 sm:gap-4 group">
                  <MessageCircle size={20} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#aaa] mb-1">{t('contact_info_whatsapp')}</p>
                    <p className="text-navy group-hover:text-sky transition-colors font-medium text-[15px] sm:text-base">+39 388 049 6719</p>
                  </div>
                </a>
                <a href="mailto:info@cannigionexperience.com" className="flex items-start gap-3 sm:gap-4 group">
                  <Mail size={20} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#aaa] mb-1">{t('contact_info_email')}</p>
                    <p className="text-navy group-hover:text-sky transition-colors font-medium text-[15px] sm:text-base">info@cannigionexperience.com</p>
                  </div>
                </a>
                <div className="flex items-start gap-3 sm:gap-4">
                  <MapPin size={20} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#aaa] mb-1">{t('contact_info_departure')}</p>
                    <p className="text-navy font-medium text-[15px] sm:text-base">Via Lungomare A. Doria, 07021 Cannigione OT</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <Clock size={20} strokeWidth={1.2} className="text-sky mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#aaa] mb-1">{t('contact_info_season')}</p>
                    <p className="text-navy font-medium text-[15px] sm:text-base">{t('footer_season')}</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 sm:gap-3 w-full bg-[#25D366] text-white py-3.5 sm:py-4 font-medium hover:bg-[#25D366]/90 transition-colors mb-3 text-[15px] sm:text-base">
                <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t('contact_whatsapp')}
              </a>
              <p className="text-sm text-[#aaa] text-center">
                {t('contact_reply_time')}
              </p>
            </motion.div>

            {/* Right — Form */}
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
              <h2 className="font-[Cormorant_Garamond] text-2xl sm:text-3xl md:text-4xl text-navy font-light italic mb-6 sm:mb-8">
                {t('contact_form_title')}
              </h2>

              {sent ? (
                <div className="bg-white p-8 sm:p-10 text-center border border-sky/20">
                  <p className="font-[Cormorant_Garamond] text-xl sm:text-2xl text-navy mb-2">{t('contact_form_success_title')}</p>
                  <p className="text-[#aaa] text-[15px] sm:text-base">{t('contact_form_success_body')}</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4 sm:space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_name')}</label>
                      <input type="text" required className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder={t('contact_form_placeholder_name')} />
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_email')}</label>
                      <input type="email" required className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder={t('contact_form_placeholder_email')} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_phone')}</label>
                      <input type="tel" className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" placeholder={t('contact_form_placeholder_phone')} />
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_type')}</label>
                      <select className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm text-[#555]">
                        <option value="">{t('contact_form_select')}</option>
                        <option value="con-skipper">{t('contact_form_type_con')}</option>
                        <option value="senza-skipper">{t('contact_form_type_senza')}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_date')}</label>
                    <input type="date" className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa] mb-1.5">{t('contact_form_message')}</label>
                    <textarea required rows={5} className="w-full px-3 sm:px-4 py-3 bg-white border border-[#E0E4EA] focus:border-sky focus:outline-none transition-colors resize-none text-sm"
                      placeholder={t('contact_form_placeholder_message')} />
                  </div>
                  <button type="submit" className="w-full bg-sky text-white py-3.5 sm:py-4 font-medium hover:bg-sky-dark transition-colors tracking-wide text-[15px] sm:text-base">
                    {t('contact_form_send')}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[300px] sm:h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d9.5178!3d41.1320!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d94b3c5a5f5e5f%3A0x0!2zVmlhIEx1bmdvbWFyZSBBLiBEb3JpYSwgQ2FubmlnaW9uZQ!5e0!3m2!1sit!2sit!4v1"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
