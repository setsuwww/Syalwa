const contact = {
  email: "syalwa@example.com",
  links: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export default function ContactTop() {
  return (
    <section className="bg-void-pure text-snow-pure py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
          <span className="bg-gold-400 inline-block h-1.5 w-1.5" />
          <span className="text-charcoal-300">04 / Contact</span>
        </div>

        <h2 className="font-display text-snow-pure text-[clamp(2.5rem,6.5vw,4.5rem)] font-semibold uppercase leading-[0.98] tracking-tight">
          Punya proyek atau ide?
          <br />
          <span className="text-gold-400 font-light">Ayo ngobrol.</span>
        </h2>

        <div className="border-charcoal-800 mt-12 flex flex-col justify-between gap-8 border-t pt-10 md:flex-row md:items-end">
          <div>
            <p className="text-charcoal-400 mb-2 font-mono text-xs uppercase tracking-widest">
              Direct Email
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="font-display text-snow-pure hover:text-gold-400 border-gold-500/60 inline-block break-all border-b pb-1 text-2xl font-medium transition-colors sm:text-3xl"
            >
              {contact.email}
            </a>
          </div>

          <ul className="flex flex-wrap gap-3">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-charcoal-700 text-snow-100 hover:border-gold-400 hover:text-gold-300 inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors"
                >
                  <span>{l.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
