import { useEffect, useState } from "react";

const STORAGE_COMMENTS_KEY = "syalwa_guestbook_comments_v1";
const STORAGE_QUOTA_KEY = "syalwa_guestbook_device_quota_v1";

const ADMIN_PIN_HASH =
  "6fdc7ef11ff77098f6ec6d2b781c6591ef300c2c04a9950565858274ca21aeef";

const IS_MAINTENANCE = false;

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function useCommentar() {
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMMENTS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quota, setQuota] = useState(() => {
    if (IS_MAINTENANCE) {
      return { commentId: null, hasCommented: false, hasEdited: false };
    }
    try {
      const saved = localStorage.getItem(STORAGE_QUOTA_KEY);
      return saved
        ? JSON.parse(saved)
        : { commentId: null, hasCommented: false, hasEdited: false };
    } catch {
      return { commentId: null, hasCommented: false, hasEdited: false };
    }
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMMENTS_KEY, JSON.stringify(comments));
    } catch (e) {
      console.error("Gagal menyimpan komentar:", e);
    }
  }, [comments]);

  useEffect(() => {
    if (IS_MAINTENANCE) return;
    try {
      localStorage.setItem(STORAGE_QUOTA_KEY, JSON.stringify(quota));
    } catch (e) {
      console.error("Gagal menyimpan kuota perangkat:", e);
    }
  }, [quota]);

  const addComment = (name, message) => {
    if (!IS_MAINTENANCE && quota.hasCommented) {
      return { ok: false, error: "Perangkat ini sudah menggunakan jatah 1x komentar." };
    }

    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) {
      return { ok: false, error: "Nama dan pesan tidak boleh kosong." };
    }

    const newComment = {
      id: `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      message: cleanMsg,
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      edited: false,
    };

    setComments((prev) => [newComment, ...prev]);

    if (IS_MAINTENANCE) {
      setQuota({
        commentId: newComment.id,
        hasCommented: false,
        hasEdited: false,
      });
    } else {
      setQuota({
        commentId: newComment.id,
        hasCommented: true,
        hasEdited: false,
      });
    }

    return { ok: true };
  };

  const editMyComment = (newMessage) => {
    if (!IS_MAINTENANCE) {
      if (!quota.hasCommented || !quota.commentId) {
        return { ok: false, error: "Belum ada komentar dari perangkat ini." };
      }
      if (quota.hasEdited) {
        return { ok: false, error: "Jatah 1x edit untuk perangkat ini sudah habis." };
      }
    }

    const cleanMsg = newMessage.trim();
    if (!cleanMsg) {
      return { ok: false, error: "Pesan tidak boleh kosong." };
    }

    setComments((prev) =>
      prev.map((c) =>
        c.id === quota.commentId
          ? { ...c, message: cleanMsg, edited: true }
          : c
      )
    );

    if (!IS_MAINTENANCE) {
      setQuota((prev) => ({ ...prev, hasEdited: true }));
    }

    return { ok: true };
  };

  // Sekarang async karena membandingkan hash SHA-256
  const unlockAdmin = async (pin) => {
    const hashedInput = await sha256(pin);
    if (hashedInput === ADMIN_PIN_HASH) {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const lockAdmin = () => {
    setIsAdmin(false);
    setSelectedIds([]);
  };

  const removeOne = (id) => {
    if (!isAdmin) return;
    setComments((prev) => prev.filter((c) => c.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removeSelected = () => {
    if (!isAdmin || selectedIds.length === 0) return;
    setComments((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
    setSelectedIds([]);
  };

  const removeAll = () => {
    if (!isAdmin) return;
    setComments([]);
    setSelectedIds([]);
  };

  return {
    comments,
    quota,
    isAdmin,
    isMaintenance: IS_MAINTENANCE,
    selectedIds,
    addComment,
    editMyComment,
    unlockAdmin,
    lockAdmin,
    removeOne,
    toggleSelect,
    removeSelected,
    removeAll,
  };
}
