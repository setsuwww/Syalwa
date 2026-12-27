import { useEffect, useRef } from "react";
import { setupAnimations } from "../lib/gsap";

const data = {
  about: [
    "Halo, aku Syalwa Nabila Raihan, lulusan SMA dengan jurusan Ilmu Pengetahuan Alam yang memiliki pengalaman menjadi tim Marketing dan Personal Assistant (PA).",
    "Memiliki kemampuan dasar mengoperasikan Microsoft Word dan Excel, terbiasa membuat laporan keuangan bulanan, mengatur jadwal harian, bernegosiasi dengan client atau nasabah, mengatur penjualan import, serta bekerja sama dalam kelompok dengan baik.",
  ],
  terminal: {
    command: "whoami",
    profile: [
      { key: "fokus", value: "Marketing & Personal Assistant (PA)" },
      { key: "pendidikan", value: "SMA — Ilmu Pengetahuan Alam" },
      { key: "basis", value: "Indonesia" },
    ],
    skills: ["HTML", "CSS", "JS", "ReactJS"],
  },
};

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- 1. Kolom Kiri: Editorial Reveal ---------- */
        const leftTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });

        leftTl
          .from(".about-eyebrow", { y: 12, opacity: 0, duration: 0.5 })
          .from(
            ".about-title .title-char",
            {
              yPercent: 110,
              opacity: 0,
              stagger: 0.025,
              duration: 0.75,
              ease: "expo.out",
            },
            "-=0.3"
          )
          .from(
            ".about-para",
            {
              y: 18,
              opacity: 0,
              stagger: 0.14,
              duration: 0.7,
            },
            "-=0.45"
          );

        /* ---------- 2. Kolom Kanan: Terminal Typing Sequence ---------- */
        const termTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".about-terminal",
            start: "top 82%",
            once: true,
          },
        });

        // Munculkan window terminal
        termTl
          .from(".about-terminal", {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          })
          // Efek mengetik "whoami" huruf per huruf
          .from(
            ".term-cmd-char",
            {
              display: "none",
              stagger: 0.11,
              duration: 0.01,
            },
            "+=0.25"
          )
          // Jeda sejenak setelah tekan Enter, lalu tampilkan output terminal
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

        /* ---------- 3. Kedipan Kursor Terminal ---------- */
        gsap.to(".term-cursor", {
          opacity: 0,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }, root);

      return () => ctx.revert();
    });
  }, []);

  const title = "Tentang aku";

  return (
    <section
      id="about"
      ref={rootRef}
      className="bg-canvas text-void-pure border-snow-200 border-t py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_1fr] md:gap-16">
        {/* ==================== KOLOM KIRI: ABOUT ME ==================== */}
        <div>
          <div className="about-eyebrow mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
            <span className="bg-gold-500 inline-block h-1.5 w-1.5" />
            <span className="text-charcoal-500">01 / Profile</span>
          </div>

          <h2 className="about-title font-display text-void-pure text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            {title.split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span className="title-char inline-block whitespace-pre will-change-transform">
                  {ch}
                </span>
              </span>
            ))}
          </h2>

          <div className="text-charcoal-600 mt-8 space-y-5 text-base leading-relaxed md:text-lg">
            {data.about.map((p) => (
              <p key={p} className="about-para will-change-transform">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* ==================== KOLOM KANAN: LINUX TERMINAL ==================== */}
        <div className="about-terminal border-charcoal-700 bg-void-pure text-snow-pure relative overflow-hidden border shadow-xl">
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
                {data.terminal.command.split("").map((ch, i) => (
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
              {data.terminal.profile.map((item) => (
                <div
                  key={item.key}
                  className="term-output-row flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3"
                >
                  <span className="text-lime-400 min-w-[105px] text-xs uppercase tracking-wider">
                    [{item.key}]
                  </span>
                  <span className="text-snow-100 text-xs sm:text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Output Skills dengan Aksen Gold */}
            <div className="term-output-row pt-1">
              <div className="text-charcoal-400 mb-3 flex items-center gap-2 text-xs">
                <span className="text-gold-400">❯</span>
                <span>./list-skills.sh --tech-stack</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {data.terminal.skills.map((skill) => (
                  <span
                    key={skill}
                    className="term-skill-chip border-gold-500/40 bg-gold-500/10 text-gold-300 hover:border-gold-400 hover:bg-gold-500/20 inline-flex items-center gap-2 border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors"
                  >
                    <span className="bg-gold-400 h-1.5 w-1.5" />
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
      </div>
    </section>
  );
}
