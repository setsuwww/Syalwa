import { useEffect, useRef } from "react";
import SectionHeader from "../SectionHeader";
import { setupAnimations } from "../../lib/gsap";

export default function AboutMeText({ paragraphs }) {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        gsap.from(".about-para", {
          y: 18,
          opacity: 0,
          stagger: 0.14,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });
  }, []);

  return (
    <div ref={textRef}>
      <SectionHeader index="01" label="Profile" title="Tentang aku" />

      <div className="text-charcoal-600 mt-8 space-y-5 text-sm md:text-base leading-relaxed">
        {paragraphs.map((p) => (
          <p key={p} className="about-para will-change-transform">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
