import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { setupAnimations } from "../../lib/gsap";

const contact = {
  email: "syalwanabila.77@gmail.com",
  links: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export default function ContactTop() {
  const wrapperRef = useRef(null);
  const revealRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const reveal = revealRef.current;
    if (!wrapper || !reveal) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top 85%", // Mulai membesar saat section masuk dari bawah layar
            end: "center center", // Penuh 100% tepat saat section berada di tengah layar
            scrub: true, // 1:1 mengikuti posisi scroll (maju & mundur mulus)
          },
        });

        // 1. Background hitam & konten membesar dari titik tengah
        tl.fromTo(
          reveal,
          { clipPath: "circle(0.6% at 50% 50%)" },
          { clipPath: "circle(115% at 50% 50%)", ease: "none" }
        )
          // 2. Konten di dalam sedikit zoom-in halus bersamaan dengan lingkaran
          .fromTo(
            ".contact-inner",
            { scale: 0.94, opacity: 0.4 },
            { scale: 1, opacity: 1, ease: "none" },
            0
          );
      }, wrapper);

      return () => ctx.revert();
    });
  }, []);

  return (
    /* Wrapper luar tetap bg-canvas agar sisa area di luar lingkaran menyatu dengan halaman */
    <div ref={wrapperRef} className="bg-canvas relative overflow-hidden">
      {/* Titik panduan emas super tipis di tengah sebelum lingkaran membesar */}
      <span
        aria-hidden="true"
        className="bg-gold-500/50 pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      {/* Layer Hitam + Konten yang di-reveal dari titik tengah */}
      <section
        ref={revealRef}
        style={{ clipPath: "circle(0.6% at 50% 50%)" }}
        className="bg-linear-to-r from-void-pure to-charcoal-700 text-snow-pure relative z-10 py-24 will-change-[clip-path] md:py-32"
      >
        <div className="contact-inner mx-auto max-w-6xl px-6 will-change-transform">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
            <span className="bg-gold-400 inline-block h-1.5 w-1.5" />
            <span className="text-charcoal-300">04 / Contact</span>
          </div>

          <h2 className="font-display text-snow-pure text-[clamp(2.5rem,5.5vw,3.5rem)] uppercase font-semibold leading-[1.2] tracking-tight">
            Punya proyek atau ide?
            <br />
            <span className="bg-linear-to-r from-gold-400 to-gold-200 bg-clip-text text-transparent">
              Ayo ngobrol.
            </span>
          </h2>

          <div className="border-charcoal-600 mt-12 flex flex-col justify-between gap-8 border-t pt-10 md:flex-row md:items-center">
            <div>
              <p className="text-charcoal-400 mb-2 font-mono text-xs uppercase tracking-widest">
                Direct Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-snow-pure hover:text-gold-400 border-gold-500/60 inline-block break-all border-b pb-1 text-2xl font-medium transition-colors sm:text-3xl"
              >
                {contact.email}
              </a>
            </div>

            <ul className="flex flex-wrap gap-3">
              {contact.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border-charcoal-700 text-snow-100 hover:border-gold-400 hover:text-gold-300 inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
