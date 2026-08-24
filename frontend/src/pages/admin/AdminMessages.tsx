import { useEffect, useState } from "react";
import { Eye, Loader2, Reply, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import type { IMessage } from "../../types/MessageType";

const thClass = "px-6 py-3 font-semibold";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

function authHeaders() {
  return { headers: { Authorization: "Bearer " + Cookies.get("auth_59") } };
}

type ModalState =
  | { mode: "view"; item: IMessage }
  | { mode: "reply"; item: IMessage }
  | null;

function formatDate(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [modal, setModal] = useState<ModalState>(null);
  const [replyText, setReplyText] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<IMessage | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const loadMessages = () => {
    apiConfig
      .get("/message", authHeaders())
      .then((response) => {
        setMessages((response as unknown as { data: IMessage[] }).data);
      })
      .catch(() => toast.error("Error loading messages"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const openView = (item: IMessage) => {
    setModal({ mode: "view", item });
  };

  const openReply = (item: IMessage) => {
    setReplyText(item.reply ?? "");
    setModal({ mode: "reply", item });
  };

  const closeModal = () => {
    setModal(null);
    setReplyText("");
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (modal?.mode !== "reply") return;
    setSending(true);
    try {
      await apiConfig.put(
        `/message/${modal.item._id}/reply`,
        { reply: replyText },
        authHeaders(),
      );
      toast.success("Reply sent successfully");
      closeModal();
      loadMessages();
    } catch {
      toast.error("Failed to send reply");
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget?._id) return;
    setDeleting(true);
    try {
      await apiConfig.delete(`/message/${deleteTarget._id}`, authHeaders());
      toast.success("Message deleted");
      if (modal?.item._id === deleteTarget._id) closeModal();
      setDeleteTarget(null);
      loadMessages();
    } catch {
      toast.error("Error deleting message");
    } finally {
      setDeleting(false);
    }
  };

  const activeItem = modal?.item;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Messages
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Read messages sent through the contact form and reply to senders.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#dfeaf6] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#eef2f7] text-xs uppercase tracking-wide text-[#9aa7b8]">
                <th className={thClass}>Name</th>
                <th className={thClass}>Email</th>
                <th className={thClass}>Subject</th>
                <th className={thClass}>Received</th>
                <th className={thClass}>Status</th>
                <th className={`${thClass} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#1f6feb]" />
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
                  >
                    No messages yet.
                  </td>
                </tr>
              ) : (
                messages.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-[#eef2f7] last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#1d2433]">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">{item.email}</td>
                    <td className="max-w-xs truncate px-6 py-4 text-[#5d6d7d]">
                      {item.subject}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-[#5d6d7d]">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          item.reply
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-amber-500/10 text-amber-600"
                        }`}
                      >
                        {item.reply ? "Replied" : "New"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openView(item)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                          aria-label="Read message"
                          title="Read message"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openReply(item)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                          aria-label="Reply to message"
                          title="Reply"
                        >
                          <Reply className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          aria-label="Delete message"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={closeModal}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa7b8]">
                  {modal?.mode === "view" ? "Message" : "Reply via Email"}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#1d2433]">
                  {activeItem.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:bg-[#f1f6ff]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mb-5 space-y-3 rounded-xl border border-[#eef2f7] bg-[#f8fbff] p-4 text-sm">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-[#1d2433]">From:</dt>
                <dd className="text-[#5d6d7d]">
                  {activeItem.name} ({activeItem.email})
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-[#1d2433]">Received:</dt>
                <dd className="text-[#5d6d7d]">
                  {formatDate(activeItem.createdAt)}
                </dd>
              </div>
            </dl>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#445166]">
              {activeItem.message}
            </p>

            {modal?.mode === "view" ? (
              activeItem.reply ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Your reply · {formatDate(activeItem.repliedAt)}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#1d2433]">
                    {activeItem.reply}
                  </p>
                </div>
              ) : null
            ) : (
              <form onSubmit={handleSendReply} className="mt-5">
                <label
                  htmlFor="reply-text"
                  className="mb-1.5 block text-sm font-semibold text-[#1d2433]"
                >
                  Your reply
                </label>
                <textarea
                  id="reply-text"
                  rows={5}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className={inputClass}
                  placeholder={`Hi ${activeItem.name}, thank you for reaching out...`}
                  required
                />
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {sending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Send Reply
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl border border-[#dfe6ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#445166] transition-colors hover:bg-[#f1f6ff]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1d2433]">
                  Delete this message?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5d6d7d]">
                  Are you sure you want to delete the message from{" "}
                  <span className="font-semibold text-[#1d2433]">
                    {deleteTarget.name}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#dfe6ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#445166] transition-colors hover:bg-[#f1f6ff]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(220,38,38,0.25)] transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}