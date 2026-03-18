"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

interface Props {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionTitle({ label, title, subtitle, align = "center", light = false }: Props) {
  const a = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${a} mb-16 lg:mb-20`}>
      <motion.p
        className={`text-[11px] font-[Jost] font-semibold tracking-[0.3em] uppercase mb-4 ${light ? "text-sky/70" : "text-sky"}`}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
      >
        {label}
      </motion.p>

      <motion.div
        className={`w-0 h-px mb-6 ${light ? "bg-sky/50" : "bg-sky"}`}
        whileInView={{ width: 40 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5, ease }}
      />

      <motion.h2
        className={`font-[Cormorant_Garamond] text-[clamp(2.2rem,5vw,4rem)] font-light italic leading-[1.1] ${light ? "text-white" : "text-navy"}`}
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1, ease }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          className={`mt-5 text-[17px] font-[Jost] font-light leading-[1.7] max-w-xl ${light ? "text-white/60" : "text-[#888]"}`}
          style={align === "center" ? { textAlign: "center" } : undefined}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8, ease }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
