import { useEffect, useRef } from "react";
import { setupAnimations } from "../../lib/gsap";

export default function AboutMeTerminal({ terminal }) {
  const termRef = useRef(null);

  useEffect(() => {
    const el = termRef.current;
    if (!el) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- Terminal Typing Sequence ---------- */
        const termTl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });

        termTl
          .from(el, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          })
          .from(
            ".term-cmd-char",
            {
              display: "none",
              stagger: 0.11,
              duration: 0.01,
            },
            "+=0.25"
          )
          .from(
            ".term-output-row",
            {
              y: 10,
              opacity: 0,
              stagger: 0.12,
              duration: 0.45,
              ease: "power2.out",
            },
            "+=0.3"
          )
          .from(
            ".term-skill-chip",
            {
              scale: 0.9,
              opacity: 0,
              stagger: 0.08,
              duration: 0.4,
              ease: "power2.out",
            },
            "-=0.2"
          );

        /* ---------- Kedipan Kursor Terminal ---------- */
        gsap.to(".term-cursor", {
          opacity: 0,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }, el);

      return () => ctx.revert();
    });
  }, []);

  return (
    <div
      ref={termRef}
      className="about-terminal border-charcoal-700 bg-void-pure text-snow-pure relative overflow-hidden border shadow-xl"
    >
      {/* Header Bar Ala Terminal Linux Pro */}
      <div className="border-charcoal-800 bg-void-950 flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="bg-gold-400 h-2.5 w-2.5 rounded-full" />
          <span className="bg-charcoal-600 h-2.5 w-2.5 rounded-full" />
          <span className="bg-charcoal-700 h-2.5 w-2.5 rounded-full" />
        </div>
        <span className="text-charcoal-400 font-mono text-[11px] tracking-wider">
          syalwa@archlinux: ~
        </span>
        <span className="text-gold-400/80 font-mono text-[10px] uppercase tracking-widest">
          zsh
        </span>
      </div>

      {/* Body Terminal */}
      <div className="space-y-6 p-6 font-mono text-sm sm:p-7">
        {/* Baris Prompt & Typing Command */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-gold-400 font-semibold">$ Syalwa</span>
          <span className="text-charcoal-400">~ :</span>
          <span className="text-snow-pure font-medium">
            {terminal.command.split("").map((ch, i) => (
              <span key={i} className="term-cmd-char inline-block">
                {ch}
              </span>
            ))}
          </span>
          <span
            aria-hidden="true"
            className="term-cursor bg-gold-400 inline-block h-4 w-2 align-middle"
          />
        </div>

        {/* Output Data: Fokus, Pendidikan, Basis */}
        <div className="border-charcoal-800 space-y-3">
          {terminal.profile.map((item) => (
            <div
              key={item.key}
              className="term-output-row flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3"
            >
              <span className="min-w-[105px] text-xs uppercase tracking-wider text-lime-400">
                {item.key}
              </span>
              <span className="text-snow-100 text-xs sm:text-sm">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Output Skills dengan Aksen Gold */}
        <div className="term-output-row pt-1">
          <div className="text-charcoal-400 mb-3 flex items-center gap-2 text-xs tracking-wide">
            <span className="text-gold-400">❯</span>
            <span>pip skills --tech-stack</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {terminal.skills.map((skill) => (
              <span
                key={skill}
                className="term-skill-chip text-sky-500 inline-flex items-center gap-2 text-xs font-medium tracking-wide transition-colors"
              >
                <span className="bg-sky-500 h-1 w-1" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Prompt Idle di Bagian Bawah */}
        <div className="term-output-row text-charcoal-500 pt-2 text-xs">
          <span className="text-gold-500/70">$ Syalwa</span> ~ :{" "}
          <span className="text-charcoal-400">ready_</span>
        </div>
      </div>
    </div>
  );
}
