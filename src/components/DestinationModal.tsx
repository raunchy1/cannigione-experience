"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

interface DestinationData {
  label: string;
  hook: string;
  sub: string;
  body: string[];
  features: string[];
  cta: string;
  wa: string;
  image: string;
}

const destinations: Record<string, DestinationData> = {
  maddalena: {
    label: "DESTINAZIONE ESCLUSIVA",
    hook: "Il posto più bello del Mediterraneo è a 20 minuti da qui",
    sub: "Un arcipelago che toglie il respiro. Ogni volta.",
    body: [
      "Dimentica le spiagge affollate e i resort standardizzati. La Maddalena è un altro mondo — acque color smeraldo talmente cristalline che puoi vedere il fondale a 10 metri di profondità, calette nascoste tra graniti rosa che nessun tour bus raggiungerà mai.",
      "Con Cannigionexperience parti dal Pontile Albatros e in 20 minuti sei in un paradiso che la maggior parte dei turisti non vedrà mai. Noi conosciamo ogni angolo segreto dell'arcipelago. Tu devi solo salire a bordo.",
      "Pochi posti disponibili ogni giorno. Le prenotazioni si esauriscono in pochi giorni.",
    ],
    features: ["Partenza Pontile Albatros", "Skipper locale esperto", "Courtesy car inclusa"],
    cta: "Prenota La Maddalena",
    wa: "Ciao, vorrei prenotare un'escursione all'Arcipelago di La Maddalena",
    image: "/images/destinations/maddalena.webp",
  },
  spargi: {
    label: "DESTINAZIONE ESCLUSIVA",
    hook: "Una caletta così bella che sembra finta. È reale. Ed è tua.",
    sub: "Acque turchesi · Graniti rosa · Silenzio assoluto",
    body: [
      "Spargi è il segreto meglio custodito dell'arcipelago. Mentre i traghetti scaricano i turisti a La Maddalena, noi ti portiamo qui — in calette dove l'acqua cambia da turchese a smeraldo a cobalto in pochi metri.",
      "Il nostro gommone ti permette di entrare dove le barche grandi non possono arrivare. Calette strette, fondali bassi, angoli nascosti che diventeranno il tuo ricordo più bello di questa estate.",
      "Non esistono strade per Spargi. L'unico modo per arrivarci è via mare. L'unico modo per farlo bene è con noi.",
    ],
    features: ["Calette esclusive", "Snorkeling incluso", "Max 8 persone"],
    cta: "Prenota Spargi",
    wa: "Ciao, vorrei prenotare un'escursione a Isola Spargi",
    image: "/images/destinations/spargi.jpeg",
  },
  budelli: {
    label: "DESTINAZIONE LEGGENDARIA",
    hook: "La spiaggia più famosa del Mediterraneo. Solo per voi.",
    sub: "Un'esperienza che non si dimentica in 40 anni",
    body: [
      "La Spiaggia Rosa di Budelli è protetta dal 1994. Non puoi calpestare la sabbia rosa. Ma puoi avvicinarti, nuotare nelle sue acque, ammirarla da bordo con un calice in mano mentre il sole la illumina all'ora d'oro.",
      "Ci sono fotografie di Budelli che circolano su Instagram con milioni di like. Quelle persone erano lì. Tu puoi esserci anche tu — oggi, quest'estate.",
      "La burocrazia limita l'accesso. La nostra esperienza ti porta là dove la maggior parte non arriverà mai.",
    ],
    features: ["Vista Spiaggia Rosa", "Aperitivo a bordo", "Foto e ricordi unici"],
    cta: "Prenota Budelli",
    wa: "Ciao, vorrei prenotare un'escursione a Budelli e la Spiaggia Rosa",
    image: "/images/destinations/budelli.jpg",
  },
  santamaria: {
    label: "PARADISO NASCOSTO",
    hook: "Acque così blu che non crederai ai tuoi occhi. Garantito.",
    sub: "L'isola dimenticata dai turisti. Ricordata per sempre da chi ci va.",
    body: [
      "Santa Maria non compare nelle guide turistiche di massa. Non ha hotel, non ha ristoranti. Ha solo questo: un mare di un blu così intenso, così pulito che la prima volta che lo vedi ti fermi in silenzio.",
      "Arrivi, getti l'ancora, tuffati. L'acqua è a 25 gradi. Il fondale è fatto di posidonia e sabbia bianca. Sopra di te, solo cielo e granito.",
      "Questo è il tipo di giornata che racconti ancora a 70 anni.",
    ],
    features: ["Spiagge selvagge", "Snorkeling cristallino", "Zero folla garantita"],
    cta: "Prenota Santa Maria",
    wa: "Ciao, vorrei prenotare un'escursione a Isola Santa Maria",
    image: "/images/destinations/santamaria.jpg",
  },
  caprera: {
    label: "NATURA INCONTAMINATA",
    hook: "L'isola di Garibaldi nasconde calette che nemmeno i sardi conoscono.",
    sub: "Natura selvaggia · Storia millenaria · Mare da sogno",
    body: [
      "Caprera è metà parco nazionale, metà paradiso marino. Da mare rivela i suoi segreti più profondi — insenature granitiche accessibili solo con un gommone di piccole dimensioni.",
      "Noi conosciamo ogni singola caletta. Quelle che non sono su Google Maps. Quelle dove non arriva nessuno. Quelle che, una volta viste, diventano il motivo per cui torni qui ogni anno.",
      "Una giornata a Caprera con noi vale più di una settimana in un resort a 5 stelle.",
    ],
    features: ["Calette segrete", "Parco Nazionale", "Esperienza unica"],
    cta: "Prenota Caprera",
    wa: "Ciao, vorrei prenotare un'escursione a Caprera",
    image: "/images/destinations/caprera.webp",
  },
  coticcio: {
    label: "I CARAIBI DI SARDEGNA",
    hook: "Il posto che ti fa capire perché la Sardegna è l'isola più bella del mondo.",
    sub: "I Caraibi sono sopravvalutati. Questa è casa.",
    body: [
      "Cala Coticcio viene chiamata i Caraibi di Sardegna. L'acqua ha 12 sfumature di turchese. I graniti sono rosati e levigati. La vegetazione è selvaggia e profumata di macchia mediterranea.",
      "Per arrivarci devi navigare tra scogli e fondali bassi. Serve un gommone veloce e un pilota che conosce queste acque come il palmo della sua mano. Noi siamo quel pilota.",
      "Pochissimi turisti ci arrivano. Chi ci arriva non se ne vuole andare.",
    ],
    features: ["Accesso esclusivo", "Acque turchesi", "I Caraibi di Sardegna"],
    cta: "Prenota Cala Coticcio",
    wa: "Ciao, vorrei prenotare un'escursione a Cala Coticcio",
    image: "/images/destinations/coticcio.jpg",
  },
};

interface Props {
  destination: string;
  onClose: () => void;
}

export default function DestinationModal({ destination, onClose }: Props) {
  const data = destinations[destination];
  if (!data) return null;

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

  const waUrl = `https://wa.me/393880496719?text=${encodeURIComponent(data.wa)}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-6"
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
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white flex items-center justify-center z-10 shadow-md hover:shadow-lg transition-shadow"
          >
            <X size={16} className="text-navy" />
          </button>

          {/* LEFT — Image */}
          <div
            className="hidden md:block min-h-[500px] kenburns-bg"
            style={{
              backgroundImage: `url(${data.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* RIGHT — Content */}
          <div className="p-8 sm:p-10 md:p-12 overflow-y-auto flex flex-col justify-center gap-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[10px] font-[Jost] tracking-[0.3em] uppercase text-sky"
            >
              {data.label}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-[Cormorant_Garamond] italic font-light text-[clamp(28px,3.5vw,42px)] text-navy leading-[1.15]"
            >
              {data.hook}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[15px] font-[Jost] text-sky font-medium"
            >
              {data.sub}
            </motion.p>

            <div className="w-[50px] h-px bg-sky" />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              {data.body.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] font-[Jost] leading-[1.85] text-[#3A3A3A] mb-3.5 last:mb-0"
                >
                  {p}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {data.features.map((f) => (
                <span
                  key={f}
                  className="border border-sky text-sky-dark px-3.5 py-1 rounded-full text-[12px] font-[Jost]"
                >
                  {f}
                </span>
              ))}
            </motion.div>

            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="block w-full bg-sky text-white text-center py-4.5 font-[Jost] text-[13px] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors mt-2"
            >
              {data.cta} &rarr;
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
