import { useEffect, useRef, useState } from "react";
import { setupAnimations } from "../../lib/gsap";

export default function AdminModal({ isOpen, onClose, onUnlock }) {
  const [pin, setPin] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const modalBoxRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-focus & animasi masuk setiap kali modal dibuka
  useEffect(() => {
    if (!isOpen) return;

    setPin("");
    setErrorMsg("");

    const timer = setTimeout(() => inputRef.current?.focus(), 60);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    const cleanupAnim = setupAnimations((gsap) => {
      const box = modalBoxRef.current;
      if (!box) return;
      gsap.fromTo(
        box,
        { y: 18, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      if (typeof cleanupAnim === "function") cleanupAnim();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onUnlock(pin);

    if (success) {
      setPin("");
      setErrorMsg("");
      onClose();
    } else {
      setErrorMsg("Access denied: incorrect password.");
      setPin("");
      inputRef.current?.focus();

      // Animasi getar halus saat password salah
      setupAnimations((gsap) => {
        if (!modalBoxRef.current) return;
        gsap.fromTo(
          modalBoxRef.current,
          { x: -6 },
          { x: 0, duration: 0.35, ease: "elastic.out(1, 0.3)" }
        );
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
      className="bg-void-pure/75 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
    >
      {/* Window Terminal */}
      <div
        ref={modalBoxRef}
        onClick={(e) => e.stopPropagation()}
        className="border-charcoal-700 bg-void-pure text-snow-pure w-full max-w-md overflow-hidden border shadow-2xl"
      >
        {/* Header Bar Terminal */}
        <div className="border-charcoal-800 bg-void-950 flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="bg-red-400 hover:bg-red-300 h-2.5 w-2.5 cursor-pointer rounded-full transition-colors"
            />
            <span className="bg-charcoal-600 h-2.5 w-2.5 rounded-full" />
            <span className="bg-charcoal-700 h-2.5 w-2.5 rounded-full" />
          </div>

          <span
            id="admin-modal-title"
            className="text-charcoal-400 font-mono text-[11px] tracking-wider"
          >
            sudo auth // syalwa@root
          </span>

          <button
            type="button"
            onClick={onClose}
            className="text-charcoal-400 hover:text-snow-pure cursor-pointer font-mono text-xs"
          >
            [ESC]
          </button>
        </div>

        {/* Body Terminal */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6 font-mono text-sm">
          <div className="text-charcoal-400 space-y-1 text-xs">
            <p>Authenticating guestbook moderator privileges...</p>
            <p className="text-gold-400/80">
              Hint: Ketik password lalu tekan Enter.
            </p>
          </div>

          {/* Prompt Line: $ Password : [masked dots + caret emas berkedip] */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="border-charcoal-800 bg-void-950/90 focus-within:border-gold-500/60 relative flex cursor-text items-center gap-2.5 border px-4 py-3.5 transition-colors"
          >
            <span className="text-gold-400 font-semibold select-none">$</span>
            <span className="text-snow-200 select-none">Password :</span>

            {/* Visual Masked Password + Caret Emas Berkedip */}
            <div className="relative flex min-h-[1.25rem] flex-1 items-center overflow-hidden">
              <span className="text-gold-300 tracking-[0.2em]">
                {"•".repeat(pin.length)}
              </span>
              <span
                aria-hidden="true"
                className="bg-gold-400 ml-0.5 inline-block h-4 w-2 animate-pulse"
              />

              {/* Input asli dibuat transparan di atasnya agar ketikan & paste tetap natural */}
              <input
                ref={inputRef}
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                aria-label="Admin Password"
                className="absolute inset-0 h-full w-full cursor-text opacity-0"
              />
            </div>
          </div>

          {/* Pesan Error di dalam Terminal (tanpa alert) */}
          {errorMsg && (
            <p className="text-gold-400 text-xs">
              <span className="font-bold">[!]</span> {errorMsg}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-1 text-xs">
            <button
              type="button"
              onClick={onClose}
              className="border-charcoal-700 text-charcoal-300 hover:border-charcoal-500 hover:text-snow-pure cursor-pointer border px-4 py-2 uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gold-500 text-void-pure hover:bg-gold-400 cursor-pointer px-5 py-2 font-semibold uppercase tracking-wider transition-colors"
            >
              Execute ↵
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
