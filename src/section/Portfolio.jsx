import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Layers } from "lucide-react";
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
      {
        title: "Manajemen instrumen & penilaian audit mutu akademik",
        module: "MOD // SCALABLE & MAINTAINABLE",
        status: "TERSTRUKTUR",
      },
      {
        title: "Dashboard monitoring terstruktur dengan komponen UI modern",
        module: "MOD // MONITORING",
        status: "REAL-TIME",
      },
      {
        title: "Autentikasi & penyimpanan data real-time berbasis cloud",
        module: "MOD // SECURE",
        status: "AMAN TERLINDUNGI",
      },
    ],
    tools: [
      { name: "Next.js", role: "App Router & SSR" },
      { name: "TypeScript", role: "Type-Safe Architecture" },
      { name: "Tailwind CSS", role: "Utility Styling" },
      { name: "shadcn/ui", role: "Accessible UI System" },
      { name: "Firebase", role: "Auth & Firestore DB" },
    ],
    liveLink: "#",
    repoLink: "#",
  },
];

export default function Portfolio() {
  const rootRef = useRef(null);
  const [activeFeature, setActiveFeature] = useState(0);
  const [selectedTool, setSelectedTool] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- 1. Animasi Masuk Saat Scroll ---------- */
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

        /* ---------- 2. Parallax Lapisan Blueprint (Tanpa Glow) ---------- */
        const visualPanel = root.querySelector(".prj-visual-panel");
        const mockupCard = root.querySelector(".prj-mockup-card");
        const blueprintGrid = root.querySelector(".prj-blueprint-grid");

        if (visualPanel && mockupCard && blueprintGrid) {
          const xCard = gsap.quickTo(mockupCard, "x", {
            duration: 0.5,
            ease: "power3.out",
          });
          const yCard = gsap.quickTo(mockupCard, "y", {
            duration: 0.5,
            ease: "power3.out",
          });
          const xGrid = gsap.quickTo(blueprintGrid, "x", {
            duration: 0.7,
            ease: "power3.out",
          });
          const yGrid = gsap.quickTo(blueprintGrid, "y", {
            duration: 0.7,
            ease: "power3.out",
          });

          const onMove = (e) => {
            const rect = visualPanel.getBoundingClientRect();
            const dx = (e.clientX - rect.left) / rect.width - 0.5;
            const dy = (e.clientY - rect.top) / rect.height - 0.5;

            xCard(dx * 16);
            yCard(dy * 12);
            xGrid(dx * -10);
            yGrid(dy * -10);
          };

          const onLeave = () => {
            xCard(0);
            yCard(0);
            xGrid(0);
            yGrid(0);
          };

          visualPanel.addEventListener("mousemove", onMove);
          visualPanel.addEventListener("mouseleave", onLeave);

          return () => {
            visualPanel.removeEventListener("mousemove", onMove);
            visualPanel.removeEventListener("mouseleave", onLeave);
          };
        }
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
        <SectionHeader
          index="03"
          label="Selected Project"
          title="Portofolio"
          note="Karya pilihan yang dibangun dengan struktur kode rapi dan antarmuka yang bersih."
          className="mb-12 md:mb-14"
        />

        <div className="space-y-8">
          {projects.map((p) => {
            const currentHighlight =
              p.highlights[activeFeature] || p.highlights[0];

            return (
              <article
                key={p.title}
                className="prj-showcase border-snow-200 bg-snow-50/70 grid overflow-hidden border lg:grid-cols-[1.05fr_1.15fr]"
              >
                {/* ==================== PANEL KIRI: INTERACTIVE BLUEPRINT ==================== */}
                <div className="prj-visual-panel bg-void-pure text-snow-pure relative flex min-h-[320px] flex-col justify-between overflow-hidden p-7 sm:p-9">
                  {/* Grid latar bergerak berlawanan arah (Parallax) */}
                  <div
                    aria-hidden="true"
                    className="prj-blueprint-grid pointer-events-none absolute -inset-6 opacity-[0.07] will-change-transform"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #f9f8f2 1px, transparent 1px), linear-gradient(to bottom, #f9f8f2 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                    <span className="border-gold-500/40 bg-gold-500/10 backdrop-blur-sm text-gold-300 border px-3 py-1 tracking-wider">
                      {p.code}
                    </span>
                    <span className="text-charcoal-400 tracking-widest">
                      {p.year}
                    </span>
                  </div>

                  {/* Center Display: Mockup Card yang merespons klik fitur */}
                  <div className="relative z-10 my-8">
                    <div className="prj-mockup-card bg-void-950/95 border-charcoal-700 border p-5 shadow-2xl will-change-transform">
                      <div className="border-charcoal-800 mb-4 flex items-center justify-between border-b pb-3 font-mono text-[11px]">
                        <span className="text-charcoal-300 truncate">
                          {currentHighlight.module}
                        </span>
                        <span className="text-gold-400 flex shrink-0 items-center gap-1.5">
                          <span className="bg-gold-400 h-1.5 w-1.5 rounded-full" />
                          {currentHighlight.status}
                        </span>
                      </div>

                      <p className="font-display text-snow-pure text-3xl font-bold tracking-tight sm:text-4xl">
                        {p.title}
                      </p>
                      <p className="text-charcoal-300 mt-1.5 font-mono text-xs leading-relaxed">
                        {p.fullTitle}
                      </p>

                      {/* Progress Bar Indikator Fitur Aktif (01 / 02 / 03) */}
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {p.highlights.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            aria-label={`Lihat modul ${idx + 1}`}
                            onClick={() => setActiveFeature(idx)}
                            className={`h-1.5 cursor-pointer transition-all duration-300 ${
                              activeFeature === idx
                                ? "bg-gold-400"
                                : "bg-charcoal-800 hover:bg-charcoal-600"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Label */}
                  <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-charcoal-400">{p.type}</span>
                    <span className="text-gold-400">
                      0{activeFeature + 1} / 0{p.highlights.length}
                    </span>
                  </div>
                </div>

                {/* ==================== PANEL KANAN: DETAIL INTERAKTIF ==================== */}
                <div className="flex flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div className="text-gold-600 mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </div>

                    <h3 className="font-display text-void-pure text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                      {p.fullTitle}
                    </h3>

                    <p className="text-charcoal-600 mt-4 text-sm leading-relaxed sm:text-base">
                      {p.desc}
                    </p>

                    {/* Daftar Fitur: Bisa diklik untuk sinkron dengan panel kiri */}
                    <ul className="mt-6 space-y-2">
                      {p.highlights.map((item, idx) => {
                        const isSelected = activeFeature === idx;
                        return (
                          <li key={item.title}>
                            <button
                              type="button"
                              onClick={() => setActiveFeature(idx)}
                              className={`flex w-full cursor-pointer items-start gap-3 border px-3.5 py-2.5 text-left text-sm transition-all ${
                                isSelected
                                  ? "border-snow-200 bg-snow-pure text-void-pure font-medium"
                                  : "text-charcoal-600 hover:border-snow-300 hover:text-void-pure border-transparent"
                              }`}
                            >
                              <span
                                className={`mt-0.5 font-mono text-xs ${
                                  isSelected
                                    ? "text-gold-600 font-semibold"
                                    : "text-charcoal-400"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="leading-snug">{item.title}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Tech Stack Interaktif */}
                  <div className="border-snow-200 mt-8 border-t pt-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-charcoal-400 font-mono text-[11px] uppercase tracking-widest">
                        Tech Stack
                      </p>
                      {selectedTool && (
                        <span className="text-gold-700 font-mono text-[11px]">
                          {selectedTool.name} — {selectedTool.role}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {p.tools.map((tool) => {
                        const isActiveTool = selectedTool?.name === tool.name;
                        return (
                          <button
                            key={tool.name}
                            type="button"
                            onClick={() =>
                              setSelectedTool(isActiveTool ? null : tool)
                            }
                            onMouseEnter={() => setSelectedTool(tool)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                              isActiveTool
                                ? "border-void-pure bg-void-pure text-snow-pure"
                                : "border-snow-300 bg-snow-pure text-void-pure hover:border-charcoal-500"
                            }`}
                          >
                            {isActiveTool && (
                              <Check className="text-gold-400 h-3 w-3" />
                            )}
                            <span>{tool.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Action Links (muncul jika link sudah diisi selain "#") */}
                    {(p.liveLink !== "#" || p.repoLink !== "#") && (
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        {p.liveLink !== "#" && (
                          <a
                            href={p.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-void-pure text-snow-pure hover:bg-charcoal-800 inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest transition-colors"
                          >
                            <span>Kunjungi Sistem</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {p.repoLink !== "#" && (
                          <a
                            href={p.repoLink}
                            target="_blank"
                            rel="noreferrer"
                            className="border-void-pure/30 text-void-pure hover:border-void-pure hover:bg-snow-100 inline-flex items-center gap-2 border px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest transition-colors"
                          >
                            <span>Source Code</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Baris Archive / Proyek Selanjutnya */}
          <div className="prj-upcoming border-snow-300 bg-snow-50/40 flex flex-col items-start justify-between gap-3 border border-dashed px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-gold-600 font-semibold">PRJ // 02</span>
              <span className="text-charcoal-500">
                Eksplorasi proyek web &amp; sistem berikutnya sedang dalam
                pengembangan.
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
