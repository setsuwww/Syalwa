import { useEffect, useRef, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import { setupAnimations } from "../lib/gsap";

const favorites = [
  {
    id: "buku",
    code: "CAT // 01",
    title: "Buku",
    subtitle: "Fiksi sejarah, mitologi & petualangan",
    items: [
      { name: "Dan Brown : Inferno", meta: "Thriller / Misteri" },
      { name: "The Fountain of Silence", meta: "Ruta Sepetys" },
      { name: "The Trials of Apollo", meta: "Rick Riordan" },
      { name: "Bumi Series", meta: "Tere Liye" },
    ],
  },
  {
    id: "musik",
    code: "CAT // 02",
    title: "Musik",
    subtitle: "Dream pop, indie & ambient nostalgia",
    items: [
      { name: "Brooklyn Baby", meta: "Lana Del Rey" },
      { name: "Nothing’s Gonna Hurt You Baby", meta: "Cigarettes After Sex" },
      { name: "Video Games", meta: "Lana Del Rey" },
      { name: "Toothbrush", meta: "DNCE" },
    ],
  },
  {
    id: "food",
    code: "CAT // 03",
    title: "Drink & Food",
    subtitle: "Comfort food & racikan kopi dingin",
    items: [
      { name: "Ramen", meta: "Savory Broth" },
      { name: "Dimsum", meta: "Steamed Bites" },
      { name: "Cranberry Americano", meta: "Fruity Espresso" },
      { name: "Citrus Cold Brew", meta: "Fresh & Bold" },
    ],
  },
];

const filterTabs = [
  { id: "all", label: "Semua (12)" },
  { id: "buku", label: "Buku" },
  { id: "musik", label: "Musik" },
  { id: "food", label: "Drink & Food" },
];

export default function Favorites() {
  const rootRef = useRef(null);
  const carouselRef = useRef(null);

  const [activeTab, setActiveTab] = useState("all");
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeItem, setActiveItem] = useState(null); // Untuk tap interaktif di mobile/desktop

  const visibleFavorites =
    activeTab === "all"
      ? favorites
      : favorites.filter((f) => f.id === activeTab);

  // Reset posisi carousel mobile setiap kali filter tab berubah
  useEffect(() => {
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  // Animasi masuk saat pertama kali di-scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        gsap.from(".fav-card", {
          y: 24,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });
  }, []);

  // Animasi halus saat ganti filter tab + interaksi hover kartu (GSAP)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const cards = gsap.utils.toArray(".fav-card");

      gsap.fromTo(
        cards,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power2.out" }
      );

      // Interaktif: kartu terangkat halus & spotlight emas mengikuti kursor
      const handlers = cards.map((card) => {
        const glow = card.querySelector(".fav-glow");
        const dot = card.querySelector(".fav-dot");

        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          gsap.to(card, {
            y: -4,
            duration: 0.3,
            ease: "power2.out",
          });

          if (glow) {
            gsap.to(glow, {
              x: x - 110,
              y: y - 110,
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
            });
          }

          if (dot) {
            gsap.to(dot, { scale: 1.6, duration: 0.25, ease: "power2.out" });
          }
        };

        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          });

          if (glow) {
            gsap.to(glow, { opacity: 0, duration: 0.35 });
          }

          if (dot) {
            gsap.to(dot, { scale: 1, duration: 0.25 });
          }
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        return { card, onMove, onLeave };
      });

      return () => {
        handlers.forEach(({ card, onMove, onLeave }) => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      };
    });
  }, [activeTab]);

  // Deteksi slide aktif saat di-swipe kanan/kiri di HP
  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 1;
    const index = Math.round(el.scrollLeft / (cardWidth + 16));
    setActiveSlide(Math.min(index, visibleFavorites.length - 1));
  };

  // Klik dot indicator di HP untuk geser ke kartu tertentu
  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const targetCard = el.children[idx];
    if (targetCard) {
      el.scrollTo({
        left: targetCard.offsetLeft - 24,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="favorite"
      ref={rootRef}
      className="bg-canvas text-void-pure border-snow-200 overflow-hidden border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header & Filter Bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-center">
          <SectionHeader index="02" label="Favorite" title="Favorit" note="Beberapa hal yang aku suka tanpa merasa bosan sedikitpun." />

          {/* Filter Tabs Minimalis */}
          <div
            role="tablist"
            aria-label="Filter kategori favorit"
            className="border-snow-200 bg-snow-50 inline-flex flex-wrap self-start border p-1 font-mono text-xs md:self-center"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer px-3.5 py-2 uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-void-pure text-snow-pure font-medium"
                      : "text-charcoal-500 hover:text-void-pure"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Carousel Horizontal di HP (< md) & Grid 3 Kolom di Desktop (>= md) */}
      <div className="mx-auto max-w-6xl">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className={`flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:gap-6 md:overflow-visible md:pb-0 ${
            visibleFavorites.length === 1
              ? "md:max-w-xl md:grid-cols-1"
              : "md:grid-cols-3"
          }`}
        >
          {visibleFavorites.map((category) => (
            <article
              key={category.id}
              className="fav-card border-snow-200 bg-snow-50/80 hover:border-gold-500/60 group relative flex w-[85vw] max-w-[340px] shrink-0 snap-center flex-col justify-between overflow-hidden border p-6 transition-colors sm:p-7 md:w-auto md:max-w-none md:shrink"
            >
              {/* Efek Spotlight Emas Halus mengikuti Kursor */}
              <div
                aria-hidden="true"
                className="fav-glow bg-gold-400/15 pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full opacity-0 blur-2xl"
              />

              <div className="relative z-10">
                {/* Top Metadata Bar */}
                <div className="border-snow-200 mb-5 flex items-center justify-between border-b pb-4">
                  <span className="text-charcoal-400 font-mono text-[11px] tracking-[0.2em]">
                    {category.code}
                  </span>
                  <span
                    className="fav-dot bg-gold-500 h-1.5 w-1.5"
                    aria-hidden="true"
                  />
                </div>

                {/* Judul Kategori */}
                <h3 className="font-display text-charcoal-500 text-2xl font-bold tracking-tight">
                  {category.title}
                </h3>
                <p className="text-charcoal-500 mt-1 text-xs">
                  {category.subtitle}
                </p>

                {/* Daftar Item Interaktif */}
                <ul className="divide-snow-200 mt-6 divide-y">
                  {category.items.map((item, idx) => {
                    const itemKey = `${category.id}-${item.name}`;
                    const isSelected = activeItem === itemKey;

                    return (
                      <li
                        key={item.name}
                        onClick={() =>
                          setActiveItem(isSelected ? null : itemKey)
                        }
                        className={`group/item cursor-pointer py-3.5 transition-all duration-200 hover:translate-x-1.5 ${
                          isSelected ? "translate-x-1.5" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-2.5">
                              <span className="text-gold-600 font-mono text-[11px] font-medium">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span
                                className={`group-hover/item:text-gold-700 text-xs font-medium transition-colors sm:text-sm ${
                                  isSelected ? "text-gold-700" : "text-void-pure"
                                }`}
                              >
                                {item.name}
                              </span>
                            </div>

                            <span className="text-charcoal-400 pl-6 font-mono text-[11px]">
                              {item.meta}
                            </span>
                          </div>

                          {/* Indikator garis emas kecil saat hover / tap */}
                          <span
                            aria-hidden="true"
                            className={`bg-gold-500 mt-2 h-px transition-all duration-200 group-hover/item:w-4 ${
                              isSelected ? "w-4" : "w-0"
                            }`}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Footer Garis Tipis */}
              <div className="border-snow-200 text-charcoal-400 relative z-10 mt-6 flex items-center justify-between border-t pt-3 font-mono text-[10px] uppercase tracking-widest">
                <span>Curated List</span>
                <span className="text-void-pure">
                  {category.items.length} Items
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Navigasi Carousel Khusus Layar HP (< md) */}
        {visibleFavorites.length > 1 && (
          <div className="mt-5 flex items-center justify-between px-6 md:hidden">
            <div className="flex items-center gap-2">
              {visibleFavorites.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-label={`Lihat kategori ${cat.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-1.5 cursor-pointer transition-all duration-300 ${
                    activeSlide === idx
                      ? "bg-void-pure w-6"
                      : "bg-snow-300 hover:bg-charcoal-400 w-2"
                  }`}
                />
              ))}
            </div>

            <span className="text-charcoal-400 font-mono text-[11px] uppercase tracking-widest">
              Swipe 0{activeSlide + 1} / 0{visibleFavorites.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
