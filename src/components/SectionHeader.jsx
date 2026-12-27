import { useEffect, useRef } from "react";
import { setupAnimations } from "../lib/gsap";

export default function SectionHeader({
  index,
  label,
  title,
  note,
  className = "",
}) {
  const headerRef = useRef(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(".sec-eyebrow", { y: 12, opacity: 0, duration: 0.45 })
          .from(
            ".sec-title-char",
            {
              yPercent: 110,
              opacity: 0,
              stagger: 0.025,
              duration: 0.75,
              ease: "expo.out",
            },
            "-=0.25"
          )
          .from(
            ".sec-note",
            { y: 12, opacity: 0, duration: 0.5 },
            "-=0.45"
          );
      }, el);

      return () => ctx.revert();
    });
  }, [title]);

  return (
    <div ref={headerRef} className={className}>
      {/* Eyebrow: kotak kecil gold + nomor indeks + label */}
      <div className="sec-eyebrow mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
        <span className="bg-gold-500 inline-block h-1.5 w-1.5" aria-hidden="true" />
        <span className="text-charcoal-500">
          {index} / {label}
        </span>
      </div>

      {/* Judul Utama dengan karakter terpecah untuk animasi reveal */}
      <h2 className="font-display text-charcoal-600 text-4xl font-bold uppercase tracking-tight sm:text-5xl">
        {title.split("").map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <span className="sec-title-char inline-block whitespace-pre will-change-transform">
              {ch}
            </span>
          </span>
        ))}
      </h2>

      {/* Catatan opsional di bawah judul */}
      {note && (
        <p className="sec-note text-charcoal-500 mt-3 max-w-md text-sm leading-relaxed sm:text-base">
          {note}
        </p>
      )}
    </div>
  );
}
