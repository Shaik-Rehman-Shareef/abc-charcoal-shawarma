"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { brand, photos } from "@/lib/data";

export default function Visit() {
  return (
    <section id="visit" className="relative bg-cream py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.3em] text-coal mb-5">
              04 — Visit
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-editorial">
              Come for the smoke.
              <br />
              <em className="not-italic text-ember">Stay for the second one.</em>
            </h2>

            <div className="mt-12 grid sm:grid-cols-2 gap-10">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.25em] text-coal mb-3">
                  Address
                </h3>
                <p className="font-serif text-[16px] leading-[1.55] text-char/85">
                  {brand.address.line1}
                  <br />
                  {brand.address.line2}
                  <br />
                  {brand.address.line3}
                  <br />
                  {brand.address.line4}
                </p>
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-[12px] uppercase tracking-[0.22em] underline underline-offset-4"
                >
                  Open in Google Maps →
                </a>
              </div>

              <div>
                <h3 className="text-[11px] uppercase tracking-[0.25em] text-coal mb-3">
                  Hours
                </h3>
                {brand.hours.map((h) => (
                  <p
                    key={h.day}
                    className="font-serif text-[16px] leading-[1.55] text-char/85"
                  >
                    {h.day}
                    <br />
                    <span className="text-char/65">{h.time}</span>
                  </p>
                ))}
                <h3 className="text-[11px] uppercase tracking-[0.25em] text-coal mt-8 mb-3">
                  Phone
                </h3>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, "")}`}
                  className="font-serif text-[16px] text-char/85"
                >
                  {brand.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href={brand.whatsapp}
                className="inline-flex items-center gap-2 rounded-full bg-char text-cream px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
              >
                WhatsApp order
              </a>
              <a
                href={brand.swiggy}
                className="inline-flex items-center gap-2 rounded-full border border-char/25 px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
              >
                Swiggy
              </a>
              <a
                href={brand.zomato}
                className="inline-flex items-center gap-2 rounded-full border border-char/25 px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
              >
                Zomato
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            className="md:col-span-6"
          >
            <div className="relative aspect-[4/5] md:aspect-[4/4.6] rounded-sm overflow-hidden bg-soot">
              <Image
                src={photos.visit}
                alt="ABC Charcoal Shawarma counter"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-char/90 via-char/30 to-char/10" />
              <div className="absolute inset-0 flex items-end p-8 text-cream/80">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-cream/60 mb-2">
                    Plus code · FGQR+6Q
                  </p>
                  <p className="font-serif italic text-[20px] leading-snug max-w-xs">
                    Sainikpuri, Secunderabad — Telangana 500094.
                  </p>
                </div>
              </div>
              <div className="absolute top-6 right-6 grid grid-cols-2 gap-2">
                {brand.modes.map((m) => (
                  <span
                    key={m}
                    className="text-[10px] uppercase tracking-[0.2em] text-cream/75 border border-cream/20 rounded-full px-3 py-1"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
