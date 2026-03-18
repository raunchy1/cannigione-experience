"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface Props {
  end: number;
  decimals?: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export default function Counter({ end, decimals = 0, suffix, label, prefix = "" }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1500;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(eased * end);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center py-10 px-4">
      <span className="font-[Cormorant_Garamond] text-[clamp(2.5rem,5vw,4rem)] text-white font-light">
        {prefix}{decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
        <span className="text-[clamp(1rem,2vw,1.5rem)] ml-1 text-white/60">{suffix}</span>
      </span>
      <span className="text-[11px] font-[Jost] font-semibold uppercase tracking-[0.2em] text-white/40 mt-2">
        {label}
      </span>
    </div>
  );
}
