import { ArrowUp, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Favorite", href: "#favorite" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-void-pure text-snow-pure border-charcoal-800 border-t">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        {/* Bagian Atas Footer: Brand, Navigasi & Tombol Back to Top */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Kolom Brand */}
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display from-snow-pure via-snow-200 to-gold-400 inline-block bg-gradient-to-r bg-clip-text text-2xl font-extrabold tracking-tight text-transparent transition-opacity hover:opacity-85"
            >
              Syalwaanr
            </a>
            <p className="text-charcoal-400 mt-3 text-sm leading-relaxed">
              Marketing, Personal Assistant &amp; Web Explorer. Mengubah ide
              yang masih berantakan menjadi karya yang rapi dan enak dilihat.
            </p>
          </div>

          {/* Kolom Navigasi & Sosial */}
          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <p className="text-gold-400 mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                Navigation
              </p>
              <ul className="space-y-2.5 font-mono text-xs">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-charcoal-300 hover:text-snow-pure transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-gold-400 mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                Connect
              </p>
              <ul className="space-y-2.5 font-mono text-xs">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal-300 hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tombol Kembali ke Atas */}
          <a
            href="#top"
            aria-label="Kembali ke paling atas"
            className="border-charcoal-700 text-snow-200 hover:border-gold-400 hover:text-gold-300 inline-flex w-fit items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Bagian Bawah Footer: Copyright & Status */}
        <div className="border-charcoal-800 text-charcoal-400 mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 font-mono text-xs sm:flex-row sm:items-center">
          <p>
            © {year}{" "}
            <span className="text-snow-200">Syalwa Nabila Raihan</span>. All
            rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <span className="bg-gold-400 inline-block h-1.5 w-1.5" />
            <span>Based in Indonesia</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
