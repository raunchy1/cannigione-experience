"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"default" | "link" | "image">("default");

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.documentElement.style.cursor = "none";
    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    };

    const loop = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring.current) ring.current.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
      raf = requestAnimationFrame(loop);
    };

    const enter = (s: "link" | "image") => () => setState(s);
    const leave = () => setState("default");

    const bind = () => {
      document.querySelectorAll("a, button, [role=button]").forEach((el) => {
        el.addEventListener("mouseenter", enter("link"));
        el.addEventListener("mouseleave", leave);
      });
      document.querySelectorAll(".boat-image, .destination-card").forEach((el) => {
        el.addEventListener("mouseenter", enter("image"));
        el.addEventListener("mouseleave", leave);
      });
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    bind();
    const observer = new MutationObserver(bind);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.documentElement.style.cursor = "auto";
    };
  }, []);

  const ringSize = state === "image" ? 80 : state === "link" ? 56 : 40;
  const dotBg = state === "image" ? "#0EA5E9" : "#0A1628";
  const ringBorder = state === "image" ? "#0EA5E9" : state === "link" ? "#0A1628" : "rgba(10,22,40,0.35)";

  return (
    <>
      <div ref={dot} className="cursor-dot" style={{
        position: "fixed", top: 0, left: 0, width: 8, height: 8,
        borderRadius: "50%", background: dotBg, pointerEvents: "none",
        zIndex: 99999, transition: "background 0.3s", mixBlendMode: "difference",
      }} />
      <div ref={ring} className="cursor-ring" style={{
        position: "fixed", top: 0, left: 0,
        width: ringSize, height: ringSize, borderRadius: "50%",
        border: `1.5px solid ${ringBorder}`, pointerEvents: "none",
        zIndex: 99998, display: "flex", alignItems: "center", justifyContent: "center",
        transition: "width 0.4s cubic-bezier(0.16,1,0.3,1), height 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.3s",
      }}>
        {state === "image" && (
          <span style={{ fontSize: 9, fontFamily: "Jost", letterSpacing: "0.15em", color: "#0EA5E9" }}>SCOPRI</span>
        )}
      </div>
    </>
  );
}
