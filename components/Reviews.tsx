"use client";
import { motion } from "framer-motion";
import { brand, reviews } from "@/lib/data";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1 text-ember text-[18px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i}>{i + 0.5 <= value ? "★" : i < value ? "★" : "☆"}</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-char text-cream py-32 overflow-hidden">
      {/* Subtle ember glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-ember/15 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-20 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cream/55 mb-5">
              03 — From the neighbourhood
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-editorial">
              {brand.rating} stars,{" "}
              <em className="not-italic text-ember">{brand.reviewCount} reviews</em>,
              <br /> and one long queue on Saturdays.
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-10 md:border-l border-cream/10">
            <Stars value={brand.rating} />
            <p className="mt-4 text-cream/65 text-[14.5px] leading-[1.7]">
              Pulled straight from Google reviews. Nothing edited, except for length.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative p-8 border border-cream/12 rounded-sm bg-soot/40 backdrop-blur-sm"
            >
              <span className="absolute -top-4 left-6 font-serif text-[64px] leading-none text-ember/70">
                “
              </span>
              <blockquote className="font-serif italic text-[18px] leading-[1.55] text-cream/90">
                {r.quote}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-cream/10">
                <div className="text-cream text-[14px]">{r.author}</div>
                <div className="text-cream/50 text-[11px] uppercase tracking-[0.22em] mt-1">
                  {r.meta}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
