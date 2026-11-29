"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

type Drawing = "advertentie" | "contact" | "aanvragen" | "aanbod" | "analyse" | "advies";

const drawings: Record<Drawing, string[]> = {
  aanbod: [
    "M32 19 L24 20 Q20 21 20 27 L21 80 Q21 84 27 84 L75 83 Q80 83 80 77 L79 26 Q79 20 73 20 L65 20",
    "M39 16 Q39 11 47 12 L55 12 Q61 12 61 17 L65 17 L65 26 L35 26 L35 17Z",
    "M31 40 L35 44 L42 35 M49 40 L68 40 M31 55 L35 59 L42 50 M49 55 L68 55 M31 70 L35 74 L42 65 M49 70 L62 70",
    "M85 34 L89 29 L96 36 L91 41 M89 29 L67 59 L65 69 L74 65 L96 36 M68 59 L75 65",
    "M26 91 Q48 88 77 90",
  ],
  analyse: [
    "M19 17 Q41 15 63 17 L74 28 L74 77 Q74 82 69 82 L23 82 Q18 82 18 76Z M63 17 L62 29 L74 28",
    "M29 33 L51 33 M29 43 L47 43 M29 53 L39 53 M29 63 L40 63",
    "M80 52 a17 17 0 1 1 -34 0 a17 17 0 1 1 34 0",
    "M75 65 L90 81 Q94 84 97 80 Q99 77 95 74 L81 61 M54 53 L61 59 L73 46",
    "M84 25 L89 19 M91 36 L99 34 M26 91 Q49 88 77 90",
  ],
  advies: [
    "M18 20 Q50 17 84 20 Q89 20 89 26 L88 59 Q88 65 82 65 L48 65 L34 77 L35 65 L21 65 Q15 65 15 59 L15 27 Q15 21 18 20Z",
    "M29 35 L34 40 L42 30 M50 35 L73 35 M29 50 L34 55 L42 45 M50 50 L68 50",
    "M61 81 L84 81 M78 74 L85 81 L78 88",
    "M91 19 L96 13 M96 30 L103 28 M23 89 Q36 87 48 88",
  ],
  advertentie: [
    "M19 45 Q42 42 66 23 Q70 42 72 62 Q44 52 20 57 Q14 52 19 45Z",
    "M66 23 C77 21 86 62 74 65 C65 66 58 27 66 23Z",
    "M29 57 L35 77 Q42 81 47 74 L41 56 M17 46 L16 55 M71 35 Q82 40 77 50",
    "M80 25 L86 16 M86 37 L97 32 M88 51 L99 52 M18 86 Q49 82 80 85",
    "M25 46 L29 51 M31 44 L36 50 M38 41 L44 50 M45 38 L52 50 M52 34 L59 51",
  ],
  contact: [
    "M15 22 Q50 19 87 22 Q91 22 90 30 L89 75 Q88 80 82 80 L17 79 Q11 78 12 71 L13 28 Q13 22 15 22Z",
    "M13 35 Q49 33 90 35 M21 28 L22 28 M29 28 L30 28 M37 28 L38 28",
    "M23 51 L40 40 L57 52 L66 46 L78 54 L23 54 M25 62 L57 62 M25 68 L46 68",
    "M57 66 Q69 65 80 66 L80 73 L57 74Z M75 71 L78 89 L82 82 L89 80 L75 71",
    "M28 51 L35 46 M35 52 L43 45 M44 52 L48 49 M61 51 L65 49 M19 87 Q48 84 70 86",
  ],
  aanvragen: [
    "M15 22 Q47 20 85 22 Q90 23 89 29 L88 45 Q87 50 81 49 L18 49 Q11 49 12 43 L12 29 Q12 23 15 22Z",
    "M36 29 a5 5 0 1 1 -10 0 a5 5 0 1 1 10 0 M22 44 Q22 34 31 35 Q40 34 40 44Z M47 31 L64 31 M47 38 L58 38",
    "M82 36 a8 8 0 1 1 -16 0 a8 8 0 1 1 16 0 M70 36 L74 40 L81 32",
    "M15 57 Q49 55 86 57 Q90 58 89 65 L88 80 Q87 85 81 84 L18 84 Q11 84 12 78 L12 64 Q12 58 15 57Z",
    "M36 64 a5 5 0 1 1 -10 0 a5 5 0 1 1 10 0 M22 79 Q22 69 31 70 Q40 69 40 79Z M47 66 L64 66 M47 73 L58 73 M82 71 a8 8 0 1 1 -16 0 a8 8 0 1 1 16 0 M70 71 L74 75 L81 67",
    "M82 14 L85 7 M92 18 L98 13 M23 92 Q49 89 77 91",
  ],
};

export function CheckDrawing({ kind, delay = 0 }: { kind: Drawing; delay?: number }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!svg || motion.matches || !("IntersectionObserver" in window)) return;
    const showStatic = () => { if (motion.matches) svg.removeAttribute("data-draw"); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      svg.setAttribute("data-draw", "play");
      observer.disconnect();
    }, { threshold: 0.45 });
    observer.observe(svg);
    motion.addEventListener("change", showStatic);
    return () => { observer.disconnect(); motion.removeEventListener("change", showStatic); };
  }, []);

  return <svg ref={ref} className={styles.drawing} viewBox="0 0 110 100" width="110" height="100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {drawings[kind].map((d, index) => <path key={index} d={d} pathLength="1" style={{ animationDelay: `${delay + index * 0.16}s` }} />)}
  </svg>;
}
