import { useEffect, useRef } from "react";
import SectionHeader from "../components/SectionHeader";
import { setupAnimations } from "../lib/gsap";

const projects = [
  {
    code: "PRJ // 01",
    year: "2026",
    title: "SI-AMPP",
    fullTitle: "Sistem Informasi Audit Mutu Pembelajaran Perkuliahan",
    type: "Full-Stack Web Application",
    desc: "Platform digital untuk mengelola, memantau, dan mengevaluasi standar mutu pembelajaran perkuliahan secara terstruktur—mulai dari pengisian instrumen audit, validasi data akademik, hingga rekapitulasi laporan evaluasi.",
    highlights: [
      "Manajemen instrumen & penilaian audit mutu akademik",
      "Dashboard monitoring terstruktur dengan komponen UI modern",
      "Autentikasi & penyimpanan data real-time berbasis cloud",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Firebase"],
    liveLink: "#", // Ganti dengan URL deploy proyek jika sudah ada
    repoLink: "#", // Ganti dengan URL GitHub jika ada
  },
];

export default function Portfolio() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        gsap.from(".prj-showcase", {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });

        gsap.from(".prj-upcoming", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".prj-upcoming",
            start: "top 90%",
            once: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });
  }, []);

  return (
    <section
      id="portfolio"
      ref={rootRef}
      className="bg-canvas text-void-pure border-snow-200 border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header Section Reusable */}
        <SectionHeader
          index="03"
          label="Selected Project"
          title="Portofolio"
          note="Karya pilihan yang dibangun dengan struktur kode rapi dan antarmuka yang bersih."
          className="mb-12 md:mb-14"
        />

        {/* Featured Project Showcase */}
        <div className="space-y-8">
          {projects.map((p) => (
            <article
              key={p.title}
              className="prj-showcase border-snow-200 bg-snow-50/70 hover:border-charcoal-400/70 group grid overflow-hidden border transition-colors lg:grid-cols-[1.05fr_1.15fr]"
            >
              {/* PANEL KIRI: Visual Monokrom & Gold Blueprint */}
              <div className="bg-void-pure text-snow-pure relative flex min-h-[300px] flex-col justify-between overflow-hidden p-7 sm:p-9">
                {/* Grid latar halus ala blueprint teknis */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #f9f8f2 1px, transparent 1px), linear-gradient(to bottom, #f9f8f2 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Top Bar Panel Visual */}
                <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                  <span className="border-gold-500/40 bg-gold-500/10 backdrop-blur-sm text-gold-300 border px-3 py-1 tracking-wider">
                    {p.code}
                  </span>
                  <span className="text-charcoal-400 tracking-widest">
                    {p.year}
                  </span>
                </div>

                {/* Center Display: Monogram Proyek & Wireframe Card */}
                <div className="relative z-10 my-8">
                  <div className="bg-void-950/90 border-gold-500/50 border p-5 transition-colors duration-300">
                    <div className="border-charcoal-800 mb-4 flex items-center justify-between border-b pb-3 font-mono text-[11px]">
                      <span className="text-charcoal-400">
                        DASHBOARD
                      </span>
                      <span className="flex items-center gap-1.5 text-gold-400">
                        <span className="bg-gold-400 h-1.5 w-1.5 rounded-full" />
                        ACTIVE
                      </span>
                    </div>

                    <p className="font-display text-snow-pure text-3xl font-bold tracking-tight sm:text-4xl">
                      {p.title}
                    </p>
                    <p className="text-charcoal-300 mt-1.5 font-mono text-xs leading-relaxed">
                      {p.fullTitle}
                    </p>

                  </div>
                </div>

                {/* Bottom Label */}
                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-charcoal-400">{p.type}</span>
                  <span className="text-gold-400">Featured Build</span>
                </div>
              </div>

              {/* PANEL KANAN: Deskripsi, Fitur & Tech Stack */}
              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-gold-600">
                    <span>Case Study</span>
                  </div>

                  <h3 className="font-display text-void-pure text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                    {p.fullTitle}
                  </h3>

                  <p className="text-charcoal-600 mt-4 text-sm leading-relaxed sm:text-base">
                    {p.desc}
                  </p>

                  {/* Poin Utama Sistem */}
                  <ul className="mt-6 space-y-2.5">
                    {p.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-charcoal-700 flex items-start gap-2.5 text-sm"
                      >
                        <span className="text-gold-600 mt-1 font-mono text-xs">
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action Links */}
                <div className="border-snow-200 mt-8 border-t pt-6">
                  <p className="text-charcoal-400 mb-3 font-mono text-[11px] uppercase tracking-widest">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border-snow-300 bg-snow-pure text-void-pure border px-3 py-1 font-mono text-xs font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Baris Archive / Proyek Selanjutnya */}
          <div className="prj-upcoming border-snow-300 bg-snow-50/40 flex flex-col items-start justify-between gap-3 border border-dashed px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-gold-600 font-semibold">PRJ // 02</span>
              <span className="text-charcoal-500">
                Eksplorasi proyek web & sistem berikutnya sedang dalam pengembangan.
              </span>
            </div>
            <span className="text-charcoal-400 font-mono text-[11px] uppercase tracking-widest">
              [ Coming Soon ]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
