"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { brand } from "@/lib/data";

const Shawarma3D = dynamic(() => import("./Shawarma3D"), { ssr: false });

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Shawarma3D />
      </div>

      {/* warm radial light behind the spit */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 55% 55%, rgba(255,150,80,0.18), transparent 55%)",
        }}
      />
      {/* fade to next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-b from-transparent to-cream z-10" />

      <div className="relative z-20 mx-auto max-w-[1400px] px-6 md:px-10 pt-32 md:pt-40 pb-24">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className="text-[11px] uppercase tracking-[0.3em] text-coal mb-6"
            >
              Sainikpuri · Since the smoke rose
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.05, ease: [0.2, 0.7, 0.2, 1] }}
              className="font-telugu text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-editorial text-char"
            >
              {brand.telugu}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.35 }}
              className="mt-6 font-serif italic text-[clamp(1.3rem,2vw,1.9rem)] text-char/80 max-w-xl leading-snug"
            >
              {brand.teluguRoman} — charcoal-grilled, hand-rolled, and worth the
              wait.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="md:col-span-5 md:pl-10 border-l border-char/10 max-w-md text-[14.5px] leading-[1.65] text-char/75"
          >
            <p>{brand.oneLiner}</p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-char text-cream px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
              >
                See the menu →
              </a>
              <a
                href={brand.whatsapp}
                className="inline-flex items-center gap-2 rounded-full border border-char/25 px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-coal z-20"
      >
        Scroll
      </motion.div>
    </section>
  );
}
