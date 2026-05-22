import { marqueeWords } from "@/lib/data";

export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <section className="relative bg-char text-cream py-6 overflow-hidden border-y border-char/40">
      <div className="flex whitespace-nowrap marquee-track gap-12">
        {row.map((w, i) => (
          <span
            key={i}
            className="font-serif text-[clamp(1.4rem,2.6vw,2.4rem)] tracking-editorial italic"
          >
            {w}
            <span className="mx-12 text-ember">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
