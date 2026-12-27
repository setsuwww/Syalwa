import { useEffect, useState } from "react";
import { Syalwa } from "./Syalwa";
import { navlinks } from "../constants/navlinks";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Deteksi section aktif saat di-scroll
      const scrollPos = window.scrollY + 140;
      for (let i = navlinks.length - 1; i >= 0; i--) {
        const href = navlinks[i][1];
        const target = document.querySelector(href);
        if (target && target.offsetTop <= scrollPos) {
          setActiveHref(href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Spacer untuk header fixed */}
      <div className="h-16" aria-hidden="true" />

      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 motion-reduce:transition-none ${
          scrolled ? "px-4 pt-3 sm:px-6" : "px-0 pt-0"
        }`}
      >
        <nav
          aria-label="Navigasi Utama"
          className={`mx-auto flex h-16 items-center justify-between border px-6 transition-all duration-300 motion-reduce:transition-none ${
            scrolled
              ? "border-snow-300/90 bg-canvas/85 shadow-void-pure/5 max-w-6xl shadow-lg backdrop-blur-md"
              : "border-snow-200 bg-canvas/95 max-w-full border-x-transparent border-t-transparent"
          }`}
        >
          <Syalwa />

          {/* Menu Navigasi */}
          <ul className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest sm:gap-8 sm:text-xs">
            {navlinks.map(([label, href]) => {
              const isActive = activeHref === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={`focus-visible:outline-gold-500 relative inline-flex items-center gap-1.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isActive
                        ? "text-void-pure font-semibold"
                        : "text-charcoal-500 hover:text-void-pure"
                    }`}
                  >
                    {/* Titik aksen emas kecil pada menu aktif */}
                    <span
                      aria-hidden="true"
                      className={`bg-gold-500 h-1 w-1 transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </>
  );
}
