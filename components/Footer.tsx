import { brand } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-char text-cream/80 pt-24 pb-10 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-cream/55 mb-4">
              ABC · Charcoal Shawarma · Sainikpuri
            </p>
            <h3 className="font-telugu text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-editorial text-cream">
              {brand.telugu}
            </h3>
          </div>
          <div className="flex flex-col md:items-end gap-3 text-[13px]">
            <a href={brand.whatsapp} className="hover:text-cream">WhatsApp</a>
            <a href={brand.instagram} className="hover:text-cream">Instagram</a>
            <a href={brand.swiggy} className="hover:text-cream">Swiggy</a>
            <a href={brand.zomato} className="hover:text-cream">Zomato</a>
          </div>
        </div>

        <div className="editorial-rule opacity-30 mb-8" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-cream/45">
          <p>© {new Date().getFullYear()} ABC Charcoal Shawarma · Women-owned</p>
          <p>{brand.phoneDisplay} · Sainikpuri, Secunderabad 500094</p>
        </div>
      </div>
    </footer>
  );
}
