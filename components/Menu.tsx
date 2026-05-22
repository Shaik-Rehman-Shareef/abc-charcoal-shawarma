"use client";
import { motion } from "framer-motion";
import { menu } from "@/lib/data";

export default function Menu() {
  return (
    <section id="menu" className="relative bg-bone py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-coal mb-5">
              02 — The Menu
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-editorial max-w-2xl">
              A short list, done <em className="text-ember not-italic">properly.</em>
            </h2>
          </div>
          <p className="text-[14px] text-char/65 max-w-sm">
            We keep the menu small on purpose. Everything is rolled to order — prices on
            the counter board, soft-launching online soon.
          </p>
        </div>

        <div className="editorial-rule mb-12" />

        <div className="space-y-24">
          {menu.map((cat) => (
            <div key={cat.category}>
              <div className="grid md:grid-cols-12 gap-8 md:gap-12">
                <div className="md:col-span-3">
                  <h3 className="font-serif italic text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-char">
                    {cat.category}
                  </h3>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-coal">
                    {cat.items.length} items
                  </p>
                </div>
                <div className="md:col-span-9 space-y-10">
                  {cat.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: i * 0.06 }}
                      className="group grid md:grid-cols-12 gap-4 pb-8 border-b border-char/10 last:border-b-0"
                    >
                      <div className="md:col-span-7">
                        <div className="flex items-baseline gap-3 mb-2">
                          <h4 className="font-serif text-[clamp(1.2rem,1.8vw,1.7rem)] tracking-editorial">
                            {item.name}
                          </h4>
                          {item.tag && (
                            <span className="text-[10px] uppercase tracking-[0.22em] text-ember">
                              ✦ {item.tag}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-[14.5px] leading-[1.65] text-char/70 max-w-xl">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="md:col-span-5 md:text-right flex md:justify-end items-start">
                        <span className="text-[12px] uppercase tracking-[0.22em] text-coal group-hover:text-char transition-colors">
                          Order at counter →
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
