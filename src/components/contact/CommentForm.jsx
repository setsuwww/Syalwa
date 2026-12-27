import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Info, Lock } from "lucide-react";

export default function CommentForm({
  quota,
  onAddComment,
  feedback,
  setFeedback,
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onAddComment(name, message);
    if (!res.ok) {
      setFeedback(res.error);
      return;
    }
    setName("");
    setMessage("");
    setFeedback("Pesan terkirim. Kamu masih memiliki 1x kesempatan edit.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-snow-200 bg-snow-50/80 h-fit border p-6 sm:p-8"
    >
      {/* Header Kartu Form */}
      <div className="border-snow-200 mb-6 flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2.5">
          <span className="bg-gold-500 h-1.5 w-1.5" aria-hidden="true" />
          <span className="text-charcoal-500 font-mono text-[11px] uppercase tracking-[0.2em]">
            Guest Note
          </span>
        </div>

        <span className="text-charcoal-400 inline-flex items-center gap-1.5 font-mono text-[11px]">
          {quota.hasCommented ? (
            <>
              <Lock className="text-gold-600 h-3 w-3" />
              <span>1/1 Terkirim</span>
            </>
          ) : (
            <span>0/1 Terkirim</span>
          )}
        </span>
      </div>

      <div className="space-y-5">
        {/* Input Nama */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="guest-name"
              className="text-void-pure font-mono text-xs uppercase tracking-wider"
            >
              Nama
            </label>
            <span className="text-charcoal-400 font-mono text-[11px]">
              {name.length}/40
            </span>
          </div>
          <input
            id="guest-name"
            type="text"
            maxLength={40}
            disabled={quota.hasCommented}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (feedback) setFeedback("");
            }}
            placeholder={
              quota.hasCommented
                ? "Jatah komentar perangkat sudah digunakan"
                : "Tulis namamu..."
            }
            className="border-snow-300 bg-snow-pure text-void-pure placeholder:text-charcoal-400 focus:border-void-pure disabled:bg-snow-100/70 disabled:text-charcoal-400 w-full border px-4 py-3 text-sm outline-none transition-colors disabled:cursor-not-allowed"
          />
        </div>

        {/* Input Pesan */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="guest-msg"
              className="text-void-pure font-mono text-xs uppercase tracking-wider"
            >
              Pesan
            </label>
            <span className="text-charcoal-400 font-mono text-[11px]">
              {message.length}/240
            </span>
          </div>
          <textarea
            id="guest-msg"
            rows={4}
            maxLength={240}
            disabled={quota.hasCommented}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (feedback) setFeedback("");
            }}
            placeholder={
              quota.hasCommented
                ? "Gunakan tombol Edit (1x) pada komentarmu di samping jika ingin mengubah pesan."
                : "Tinggalkan sapaan, kesan, atau catatan singkat..."
            }
            className="border-snow-300 bg-snow-pure text-void-pure placeholder:text-charcoal-400 focus:border-void-pure disabled:bg-snow-100/70 disabled:text-charcoal-400 w-full resize-none border px-4 py-3 text-sm leading-relaxed outline-none transition-colors disabled:cursor-not-allowed"
          />
        </div>

        {/* Tombol Kirim */}
        <button
          type="submit"
          disabled={quota.hasCommented}
          className="bg-void-pure text-snow-pure hover:bg-charcoal-800 disabled:bg-snow-200 disabled:text-charcoal-400 inline-flex w-full cursor-pointer items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-widest transition-colors disabled:cursor-not-allowed"
        >
          {quota.hasCommented ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              <span>Pesan Terkirim (1/1)</span>
            </>
          ) : (
            <>
              <span>Kirim Pesan</span>
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        {/* Notifikasi Status / Feedback */}
        {feedback && (
          <div className="border-gold-500/40 bg-gold-50 text-charcoal-700 flex items-start gap-2.5 border px-4 py-3 text-xs leading-relaxed">
            <Info className="text-gold-600 mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}
      </div>
    </form>
  );
}
