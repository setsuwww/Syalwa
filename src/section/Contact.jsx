import { useState } from "react";
import SectionHeader from "../components/SectionHeader";
import ContactTop from "../components/contact/ContactTop";
import CommentForm from "../components/contact/CommentForm";
import CommentList from "../components/contact/CommentList";
import AdminModal from "../components/contact/AdminModal";
import { useCommentar } from "../hooks/useCommentar";

export default function Contact() {
  const {
    comments,
    quota,
    isAdmin,
    selectedIds,
    addComment,
    editMyComment,
    unlockAdmin,
    lockAdmin,
    removeOne,
    toggleSelect,
    removeSelected,
    removeAll,
  } = useCommentar();

  const [feedback, setFeedback] = useState("");
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const handleUnlock = (pin) => {
    const ok = unlockAdmin(pin);
    if (ok) {
      setFeedback("Mode Admin Syalwa aktif.");
    }
    return ok;
  };

  return (
    <div id="contact">
      {/* 1. Bagian Atas: Hitam */}
      <ContactTop />

      {/* 2. Bagian Bawah: Putih (Kiri Form, Kanan List Komentar) */}
      <section className="bg-canvas text-void-pure border-snow-200 border-t py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              index="05"
              label="Guestbook"
              title="Tinggalkan Jejak"
              note="Ruang santai buat ninggalin pesan singkat. Setiap perangkat punya 1x kesempatan kirim & 1x edit."
            />

            {/* Status Kuota & Tombol Buka Modal Admin */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="border-snow-300 bg-snow-50 text-charcoal-600 border px-3 py-1.5">
                Kuota Perangkat:{" "}
                <strong className="text-void-pure">
                  {!quota.hasCommented
                    ? "1 Comment + 1 Edit"
                    : !quota.hasEdited
                    ? "0 Comment + 1 Edit"
                    : "Habis (2/2)"}
                </strong>
              </span>

              {!isAdmin ? (
                <button
                  type="button"
                  onClick={() => setIsAdminModalOpen(true)}
                  className="border-snow-300 text-charcoal-500 hover:border-void-pure hover:text-void-pure cursor-pointer border px-3 py-1.5 uppercase tracking-wider transition-colors"
                >
                  Admin
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    lockAdmin();
                    setFeedback("Mode Admin dinonaktifkan.");
                  }}
                  className="bg-gold-500/15 border-gold-500 text-gold-700 cursor-pointer border px-3 py-1.5 font-medium uppercase tracking-wider"
                >
                  Exit Admin
                </button>
              )}
            </div>
          </div>

          {/* Grid Kiri & Kanan */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
            <CommentForm
              quota={quota}
              onAddComment={addComment}
              feedback={feedback}
              setFeedback={setFeedback}
            />

            <CommentList
              comments={comments}
              quota={quota}
              isAdmin={isAdmin}
              selectedIds={selectedIds}
              onEditComment={editMyComment}
              onRemoveOne={removeOne}
              onToggleSelect={toggleSelect}
              onRemoveSelected={removeSelected}
              onRemoveAll={removeAll}
              setFeedback={setFeedback}
            />
          </div>
        </div>
      </section>

      {/* Modal Terminal Login Admin */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onUnlock={handleUnlock}
      />
    </div>
  );
}
