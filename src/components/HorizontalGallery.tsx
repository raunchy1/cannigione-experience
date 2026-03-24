"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import DestinationModal from "@/components/DestinationModal";
import { useLanguage } from "@/lib/LanguageContext";

interface Destination {
  name: string;
  subtitle: string;
  image: string;
  key: string;
}

export default function HorizontalGallery({ destinations }: { destinations: Destination[] }) {
  const { t, lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedDest, setSelectedDest] = useState<string | null>(null);

  useEffect(() => {
    let gsapCtx: { revert: () => void } | null = null;
    let killed = false;

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (killed) return;

      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      await new Promise((r) => requestAnimationFrame(r));

      const totalScroll = track.scrollWidth - window.innerWidth;

      gsapCtx = gsap.context(() => {
        gsap.to(track, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: `+=${totalScroll}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      ScrollTrigger.refresh();
    })();

    return () => {
      killed = true;
      gsapCtx?.revert();
    };
  }, []);

  const heights = ["75vh", "55vh", "65vh", "60vh", "70vh", "55vh"];
  const widths = ["30vw", "24vw", "28vw", "26vw", "30vw", "24vw"];

  return (
    <>
      <section ref={containerRef} className="relative bg-cool-white" style={{ overflow: "hidden" }}>
        <div className="absolute top-10 left-8 lg:left-20 z-10">
          <p className="text-[11px] font-[Jost] font-semibold tracking-[0.3em] uppercase text-sky">
            {lang === 'it' ? 'DESTINAZIONI' : 'DESTINATIONS'} &middot; SCROLL &rarr;
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex items-center h-screen pl-8 lg:pl-20 gap-5 lg:gap-6"
          style={{ width: "max-content" }}
        >
          {destinations.map((dest, i) => (
            <div
              key={dest.key}
              className="destination-card relative flex-shrink-0 overflow-hidden group cursor-pointer"
              style={{ height: heights[i % 6], width: widths[i % 6] }}
              onClick={() => setSelectedDest(dest.key)}
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="30vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 z-[2]">
                <h3 className="font-[Cormorant_Garamond] italic text-[24px] text-white mb-1">{dest.name}</h3>
                <p className="text-[12px] font-[Jost] text-white/60">{dest.subtitle}</p>
              </div>
              {/* Hover button */}
              <button
                className="dest-btn absolute bottom-6 left-1/2 -translate-x-1/2 border border-white/70 text-white px-7 py-2.5 font-[Jost] text-[11px] tracking-[0.15em] uppercase z-[3] transition-opacity duration-300 hover:bg-white/10"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDest(dest.key);
                }}
              >
                {t('dest_scopri')}
              </button>
            </div>
          ))}

          <div className="flex-shrink-0 w-[30vw] flex flex-col justify-center pl-12 lg:pl-16">
            <p className="font-[Cormorant_Garamond] italic text-[clamp(2rem,4vw,3rem)] text-navy leading-[1.1] mb-8">
              {t('gallery_title')}
            </p>
            <a 
              href={`https://wa.me/393880496719?text=${encodeURIComponent(
                lang === 'it' 
                  ? "Ciao, vorrei informazioni sulle destinazioni"
                  : "Hi, I'd like information about destinations"
              )}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase text-sky hover:text-navy transition-colors"
            >
              {t('gallery_cta')}
            </a>
          </div>
        </div>
      </section>

      {selectedDest && (
        <DestinationModal
          destination={selectedDest}
          onClose={() => setSelectedDest(null)}
        />
      )}
    </>
  );
}
