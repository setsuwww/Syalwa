import { UserCircle2 } from "lucide-react";
import { useState } from "react";

export default function CommentList({
  comments,
  quota,
  isAdmin,
  selectedIds,
  onEditComment,
  onRemoveOne,
  onToggleSelect,
  onRemoveSelected,
  onRemoveAll,
  setFeedback,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState("");

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditDraft(comment.message);
    setFeedback("");
  };

  const saveEdit = (e) => {
    e.preventDefault();
    const res = onEditComment(editDraft);
    if (!res.ok) {
      setFeedback(res.error);
      return;
    }
    setEditingId(null);
    setEditDraft("");
    setFeedback(
      "Komentar berhasil diperbarui (kuota perangkat terpakai penuh).",
    );
  };

  return (
    <div className="space-y-4">
      {/* Toolbar Admin: Remove Selected & Remove All */}
      {isAdmin && comments.length > 0 && (
        <div className="border-gold-500/50 bg-gold-500/10 flex flex-wrap items-center justify-between gap-3 border px-4 py-3 font-mono text-xs">
          <span className="text-void-pure font-medium">
            Admin Controls ({selectedIds.length} dipilih)
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={onRemoveSelected}
              className="border-void-pure text-void-pure hover:bg-void-pure hover:text-snow-pure disabled:opacity-40 cursor-pointer border px-3 py-1.5 uppercase transition-colors disabled:cursor-not-allowed"
            >
              Remove Selected ({selectedIds.length})
            </button>
            <button
              type="button"
              onClick={onRemoveAll}
              className="bg-void-pure text-snow-pure hover:bg-charcoal-800 cursor-pointer px-3 py-1.5 uppercase transition-colors"
            >
              Remove All
            </button>
          </div>
        </div>
      )}

      {comments.length === 0 ? (
        <div className="border-snow-300 text-charcoal-500 border border-dashed p-10 text-center font-mono text-xs">
          Belum ada pesan masuk. Jadi yang pertama ninggalin jejak!
        </div>
      ) : (
        <div className="space-y-3.5">
          {comments.map((c) => {
            const isMine = c.id === quota.commentId;
            const isEditingThis = editingId === c.id;

            return (
              <article
                key={c.id}
                className={`border p-5 transition-colors ${
                  isMine
                    ? "border-gold-500/60 bg-snow-50"
                    : "border-snow-200 bg-snow-50/60"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {isAdmin && (
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(c.id)}
                        onChange={() => onToggleSelect(c.id)}
                        aria-label={`Pilih komentar dari ${c.name}`}
                        className="accent-void-pure h-4 w-4 cursor-pointer"
                      />
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center space-x-2 mb-2">
                          <UserCircle2 />
                          <span className="font-display text-void-pure text-sm font-bold">
                            {c.name}
                            <p className="text-charcoal-400 text-[11px] font-base">
                              {c.createdAt}
                            </p>
                          </span>
                        </div>
                        {isMine && (
                          <span className="bg-gold-500/15 text-gold-700 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                            You
                          </span>
                        )}
                        {c.edited && (
                          <span className="text-charcoal-400 font-mono text-[10px] italic">
                            (edited)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Tombol Aksi */}
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    {isMine && !quota.hasEdited && !isEditingThis && (
                      <button
                        type="button"
                        onClick={() => startEdit(c)}
                        className="border-gold-500 text-gold-700 hover:bg-gold-500/10 cursor-pointer border px-2.5 py-1 uppercase"
                      >
                        Edit (1x)
                      </button>
                    )}

                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => onRemoveOne(c.id)}
                        className="border-charcoal-400 text-charcoal-700 hover:bg-void-pure hover:text-snow-pure cursor-pointer border px-2.5 py-1 uppercase transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                {/* Isi Komentar atau Form Edit */}
                {isEditingThis ? (
                  <form onSubmit={saveEdit} className="mt-4 space-y-3">
                    <textarea
                      rows={3}
                      maxLength={240}
                      value={editDraft}
                      onChange={(e) => setEditDraft(e.target.value)}
                      className="border-void-pure bg-snow-pure text-void-pure w-full resize-none border p-3 text-sm outline-none"
                    />
                    <div className="flex gap-2 font-mono text-xs">
                      <button
                        type="submit"
                        className="bg-void-pure text-snow-pure cursor-pointer px-4 py-1.5 uppercase"
                      >
                        Simpan Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="border-snow-300 text-charcoal-600 cursor-pointer border px-4 py-1.5 uppercase"
                      >
                        Batal
                      </button>
                    </div>
                  </form>
                ) : (
                  <p className="text-charcoal-700 mt-3 text-sm leading-relaxed">
                    {c.message}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
