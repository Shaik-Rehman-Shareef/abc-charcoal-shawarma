"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { photos } from "@/lib/data";

const chapters = [
  {
    n: "01",
    title: "The coal goes in first.",
    body: "Before any chicken touches the spit, a bed of real charcoal is lit and left to settle into a slow, even glow. No gas shortcuts. No cabinets pretending to be ovens.",
  },
  {
    n: "02",
    title: "Marinated, then patient.",
    body: "The chicken sits overnight in a yoghurt-and-spice marinade tuned to soak into every fibre. By the time it meets the heat, the flavour is already done — the fire just finishes the conversation.",
  },
  {
    n: "03",
    title: "Hand-rolled, in front of you.",
    body: "Every shawarma is sliced, dressed and wrapped to order at the counter. You watch it happen. The smoke is part of the deal.",
  },
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <section id="story" ref={ref} className="relative bg-cream py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-20 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-coal mb-5">
            01 — Why charcoal
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-editorial">
            Smoke isn't a flavour you can add.
            <em className="not-italic text-ember"> It has to come from fire.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          {/* Sticky visual column — photo + small 3D accent below */}
          <div className="md:col-span-5">
            <div className="sticky top-28">
              <motion.div
                style={{ y, opacity }}
                className="relative aspect-[4/5] rounded-sm overflow-hidden bg-soot"
              >
                <Image
                  src={photos.story}
                  alt="Charcoal grill"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-char/85 via-char/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-cream/90 font-serif italic text-sm">
                  Sainikpuri, Secunderabad
                </div>
              </motion.div>
              <p className="mt-4 text-[12px] uppercase tracking-[0.22em] text-coal">
                Real coal · real fire
              </p>
            </div>
          </div>

          {/* Scrolling text column */}
          <div className="md:col-span-7 space-y-28 md:pl-10 md:border-l md:border-char/10">
            {chapters.map((c, i) => (
              <motion.article
                key={c.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
              >
                <span className="block text-[11px] uppercase tracking-[0.3em] text-coal mb-3">
                  Chapter {c.n}
                </span>
                <h3 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] tracking-editorial mb-4">
                  {c.title}
                </h3>
                <p className="text-[15.5px] leading-[1.7] text-char/75 max-w-xl">
                  {c.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
