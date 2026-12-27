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
  const [activeTab, setActiveTab] = useState("all");

  const visibleFavorites =
    activeTab === "all"
      ? favorites
      : favorites.filter((f) => f.id === activeTab);

  // Animasi masuk saat pertama kali di-scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        gsap.from(".fav-card", {
          y: 22,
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

  // Animasi halus saat ganti filter tab
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      gsap.fromTo(
        root.querySelectorAll(".fav-card"),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power2.out" },
      );
    });
  }, [activeTab]);

  return (
    <section
      id="favorite"
      ref={rootRef}
      className="bg-canvas text-void-pure border-snow-200 border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header & Filter Bar */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-center">
          <SectionHeader index="02" label="Favorite" title="Favorit" />

          {/* Filter Tabs Minimalis */}
          <div
            role="tablist"
            aria-label="Filter kategori favorit"
            className="border-snow-200 bg-snow-50 inline-flex flex-wrap border p-1 font-mono text-xs self-start md:self-center"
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

        {/* Grid Kartu Kurasi */}
        <div
          className={`grid gap-6 ${
            visibleFavorites.length === 1
              ? "max-w-xl grid-cols-1"
              : "md:grid-cols-3"
          }`}
        >
          {visibleFavorites.map((category) => (
            <article
              key={category.id}
              className="fav-card border-snow-200 bg-snow-50/70 hover:border-charcoal-400/60 flex flex-col justify-between border p-6 transition-colors sm:p-7"
            >
              <div>
                {/* Top Metadata Bar */}
                <div className="border-snow-200 mb-5 flex items-center justify-between border-b pb-4">
                  <span className="text-charcoal-400 font-mono text-[11px] tracking-[0.2em]">
                    {category.code}
                  </span>
                  <span
                    className="bg-gold-500 h-1.5 w-1.5"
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

                {/* Daftar Item Bergaya Index Editorial */}
                <ul className="divide-snow-200 mt-6 divide-y">
                  {category.items.map((item, idx) => (
                    <li
                      key={item.name}
                      className="group/item flex items-baseline justify-between gap-4 py-3.5 transition-transform duration-200 hover:translate-x-1"
                    >
                      <div className="flex flex-col items-baseline gap-2">
                        <div className="space-x-2">
                          <span className="text-gold-600 font-mono text-[11px] font-medium">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-void-pure group-hover/item:text-gold-700 text-xs font-medium transition-colors">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-charcoal-400 shrink-0 font-mono text-[11px]">
                          {item.meta}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Garis Tipis */}
              <div className="border-snow-200 text-charcoal-400 mt-6 flex items-center justify-between border-t pt-3 font-mono text-[10px] uppercase tracking-widest">
                <span>Curated List</span>
                <span className="text-void-pure">
                  {category.items.length} Items
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
