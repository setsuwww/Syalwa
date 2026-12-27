import { useEffect, useRef } from "react";
import { setupAnimations } from "../lib/gsap";

const data = {
  name: ["Syalwa", "Nabila", "Raihan"],
  role: "Marketing & Administrative",
  intro:
    "Aku suka mengubah ide yang masih berantakan jadi karya yang rapi dan enak dilihat.",
  imageSrc: "/foto.jpeg", // Ganti dengan path foto kamu
  imageAlt: "Syalwa Nabila Raihan",
};

// Ukuran grid pixel penutup (10x10 = 100 kotak pixel)
const GRID_SIZE = 10;
const PIXELS = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => i);

export default function Hero() {
  const rootRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    if (!root || !frame) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- 1. Animasi Masuk (Futuristic & Tajam) ---------- */
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-meta", {
          y: 12,
          opacity: 0,
          duration: 0.5,
        })
          .from(
            ".hero-name-line",
            {
              yPercent: 105,
              opacity: 0,
              stagger: 0.09,
              duration: 0.85,
              ease: "expo.out",
            },
            "-=0.25"
          )
          .from(".hero-intro", { y: 16, opacity: 0, duration: 0.6 }, "-=0.5")
          .from(
            ".hero-cta",
            {
              y: 12,
              opacity: 0,
              stagger: 0.08,
              duration: 0.5,
            },
            "-=0.4"
          )
          .from(
            ".hero-crosshair-line",
            {
              scale: 0,
              opacity: 0,
              stagger: 0.06,
              duration: 0.7,
              ease: "power2.out",
            },
            "-=0.7"
          )
          .from(
            ".hero-frame-box",
            {
              opacity: 0,
              scale: 0.96,
              duration: 0.6,
            },
            "-=0.4"
          );

        /* ---------- 2. Efek Pixel Dissolve saat Hover Image ---------- */
        const pixels = frame.querySelectorAll(".pixel-tile");
        const label = frame.querySelector(".pixel-label");
        const img = frame.querySelector(".reveal-img");

        // Timeline paused untuk efek pixel menghilang perlahan
        const revealTl = gsap.timeline({ paused: true });

        revealTl
          // Teks "Hover Me" memudar duluan
          .to(label, {
            opacity: 0,
            y: -6,
            duration: 0.25,
            ease: "power2.out",
          })
          // Kotak-kotak hitam menyusut & menghilang acak seperti pixel
          .to(
            pixels,
            {
              opacity: 0,
              scale: 0.25,
              duration: 0.45,
              ease: "power2.inOut",
              stagger: {
                amount: 0.55, // Total durasi penyebaran pixel
                from: "random", // Hilang acak satu per satu
              },
            },
            "-=0.15"
          )
          // Foto di belakang sedikit zoom-out halus agar terasa hidup
          .fromTo(
            img,
            { scale: 1.08, filter: "grayscale(100%) contrast(1.05)" },
            {
              scale: 1,
              filter: "grayscale(0%) contrast(1)",
              duration: 0.8,
              ease: "power3.out",
            },
            0.1
          );

        const onFrameEnter = () => revealTl.play();
        const onFrameLeave = () => revealTl.reverse();

        frame.addEventListener("mouseenter", onFrameEnter);
        frame.addEventListener("mouseleave", onFrameLeave);

        return () => {
          frame.removeEventListener("mouseenter", onFrameEnter);
          frame.removeEventListener("mouseleave", onFrameLeave);
        };
      }, root);

      return () => ctx.revert();
    });
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="bg-canvas text-void-pure mx-auto grid max-w-6xl items-center gap-14 overflow-hidden px-6 pb-28 pt-20 md:grid-cols-[1.25fr_1fr] md:pt-28"
    >
      {/* ==================== KOLOM KIRI: TEKS FUTURISTIC CLEAN ==================== */}
      <div>
        {/* Metadata teknis kecil */}
        <div className="hero-meta mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
          <span className="bg-void-pure inline-block h-1.5 w-1.5" />
          <span className="text-charcoal-500">{data.role}</span>
        </div>

        {/* Nama dengan hierarki tajam */}
        <h1 className="font-display text-void-pure text-[clamp(3.25rem,10vw,6.5rem)] font-bold uppercase leading-[0.90] tracking-tight">
          {data.name.map((n, i) => (
            <span key={n} className="block overflow-hidden">
              <span
                className="hero-name-line block select-none will-change-transform"
              >
                {n}
              </span>
            </span>
          ))}
        </h1>

        {/* Intro */}
        <p className="hero-intro text-charcoal-600 border-snow-300 mt-8 max-w-md border-l-2 pl-4 text-base leading-relaxed">
          {data.intro}
        </p>

        {/* Tombol CTA: Sudut tajam modern (bukan kapsul bulat) */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#portfolio"
            className="hero-cta bg-void-pure text-snow-pure hover:bg-charcoal-800 inline-flex items-center gap-2.5 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-widest transition-colors"
          >
            <span>Lihat karya</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#contact"
            className="hero-cta border-void-pure/30 text-void-pure hover:border-void-pure hover:bg-snow-100 inline-flex items-center px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-widest border transition-colors"
          >
            Hubungi aku
          </a>
        </div>
      </div>

      {/* ==================== KOLOM KANAN: FRAME CROSSHAIR + PIXEL REVEAL ==================== */}
      <div className="relative mx-auto flex w-full max-w-[24rem] items-center justify-center p-8">
        {/* 4 Garis Crosshair melampaui sudut kotak (persis seperti referensi gambar) */}
        <span
          aria-hidden="true"
          className="hero-crosshair-line bg-void-pure/40 pointer-events-none absolute inset-x-0 top-6 h-px origin-center"
        />
        <span
          aria-hidden="true"
          className="hero-crosshair-line bg-void-pure/40 pointer-events-none absolute inset-x-0 bottom-6 h-px origin-center"
        />
        <span
          aria-hidden="true"
          className="hero-crosshair-line bg-void-pure/40 pointer-events-none absolute inset-y-0 left-6 w-px origin-center"
        />
        <span
          aria-hidden="true"
          className="hero-crosshair-line bg-void-pure/40 pointer-events-none absolute inset-y-0 right-6 w-px origin-center"
        />

        {/* Kotak Utama Interaktif */}
        <div
          ref={frameRef}
          className="hero-frame-box bg-void-pure relative aspect-square w-full cursor-pointer overflow-hidden select-none"
        >
          {/* Layer 1 (Paling Bawah): Foto Asli */}
          <img
            src={data.imageSrc}
            alt={data.imageAlt}
            className="reveal-img h-full w-full object-cover will-change-transform"
          />

          {/* Layer 2 (Tengah): Grid 10x10 Pixel Hitam yang menghilang satu per satu */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-10 grid-rows-10"
          >
            {PIXELS.map((idx) => (
              <div
                key={idx}
                className="pixel-tile bg-void-pure h-full w-full scale-[1.03] will-change-transform"
              />
            ))}
          </div>

          {/* Layer 3 (Paling Atas): Teks "Hover Me / To review image" */}
          <div className="pixel-label pointer-events-none absolute inset-0 flex flex-col items-start justify-center px-10 sm:px-14">
            <span className="text-snow-pure font-sans text-sm font-normal tracking-wide">
              Hover Me
            </span>
            <span className="text-snow-pure/90 mt-1 font-sans text-sm font-normal tracking-wide">
              To review image
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
