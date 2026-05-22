"use client";
import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 120],
    ["rgba(245,239,228,0)", "rgba(245,239,228,0.85)"]
  );
  const border = useTransform(
    scrollY,
    [0, 120],
    ["rgba(21,17,14,0)", "rgba(21,17,14,0.12)"]
  );

  return (
    <motion.header
      style={{ backgroundColor: bg, borderColor: border }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-[20px] md:text-[22px] tracking-editorial">
            ABC
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] text-coal">
            Charcoal Shawarma
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-9 text-[13px] tracking-wide">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-char/75 hover:text-char transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#visit"
          className="inline-flex items-center gap-2 rounded-full border border-char/20 px-4 py-2 text-[12px] uppercase tracking-[0.18em] hover:bg-char hover:text-cream transition-colors"
        >
          Order
          <span aria-hidden>→</span>
        </a>
      </div>
    </motion.header>
  );
}
