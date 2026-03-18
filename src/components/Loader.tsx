"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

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
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return Math.min(p + Math.random() * 18 + 5, 100);
      });
    }, 90);
    return () => clearInterval(iv);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed", inset: 0, background: "#0A1628",
            zIndex: 99999, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: "flex", justifyContent: "center", marginBottom: 60 }}
          >
            <Image
              src="/images/logo-transparent.png"
              alt="Cannigionexperience"
              height={200}
              width={440}
              style={{
                objectFit: "contain",
                filter: "brightness(0) invert(1)",
                opacity: 0.95,
              }}
              priority
              unoptimized
            />
          </motion.div>
          <div style={{ width: 200, height: 1, background: "rgba(255,255,255,0.15)", position: "relative" }}>
            <div style={{
              position: "absolute", left: 0, top: 0, height: "100%",
              background: "#0EA5E9", width: `${Math.min(progress, 100)}%`,
              transition: "width 0.1s ease",
            }} />
          </div>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: 11,
            color: "rgba(255,255,255,0.3)", marginTop: 16, letterSpacing: "0.1em",
          }}>
            {Math.round(Math.min(progress, 100))}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
