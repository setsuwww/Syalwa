import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Syalwa } from "./Syalwa";
import { navlinks } from "../constants/navlinks";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");
  const [menuOpen, setMenuOpen] = useState(false);

  // 1. Deteksi scroll & section aktif
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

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

  // 2. Kunci scroll halaman saat drawer mobile terbuka & tutup via ESC / resize
  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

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

          {/* ==================== MENU DESKTOP (>= md) ==================== */}
          <ul className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest md:flex">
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

          {/* ==================== TOMBOL HAMBURGER MOBILE (< md) ==================== */}
          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="border-snow-300 bg-snow-50/80 text-void-pure hover:border-void-pure inline-flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </nav>
      </header>

      {/* ==================== MOBILE DRAWER + BACKDROP ==================== */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop gelap transparan */}
        <div
          onClick={() => setMenuOpen(false)}
          className="bg-void-pure/45 absolute inset-0 backdrop-blur-xs"
        />

        {/* Panel Drawer Sisi Kanan */}
        <aside
          id="mobile-nav-drawer"
          aria-label="Menu Mobile"
          className={`bg-canvas border-snow-300 absolute inset-y-0 right-0 flex w-[80vw] max-w-xs flex-col justify-between border-l p-6 shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Atas Drawer: Header + Daftar Menu */}
          <div>
            <div className="border-snow-200 flex items-center justify-between border-b pb-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="bg-gold-500 h-1.5 w-1.5" />
                <span className="text-charcoal-500">Navigation</span>
              </div>

              <button
                type="button"
                aria-label="Tutup drawer"
                onClick={() => setMenuOpen(false)}
                className="border-snow-300 text-void-pure hover:border-void-pure inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="divide-snow-200 mt-4 divide-y">
              {navlinks.map(([label, href], idx) => {
                const isActive = activeHref === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between py-4 transition-colors ${
                        isActive
                          ? "text-void-pure"
                          : "text-charcoal-500 hover:text-void-pure"
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs ${
                            isActive
                              ? "text-gold-600 font-semibold"
                              : "text-charcoal-400"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-lg tracking-tight ${
                            isActive ? "font-bold" : "font-medium"
                          }`}
                        >
                          {label}
                        </span>
                      </div>

                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-gold-600" : "text-charcoal-400"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bawah Drawer: Metadata singkat */}
          <div className="border-snow-200 border-t pt-5 font-mono text-[11px]">
            <p className="text-void-pure font-medium">Syalwa Nabila Raihan</p>
            <p className="text-charcoal-400 mt-1">
              Marketing &amp; Personal Assistant
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
