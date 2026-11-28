import { useState, useEffect } from "react";
import {
  BookOpen,
  Layers,
  Clock,
  AlertCircle,
  Plus,
  X,
  Trash2,
  Pencil,
  Check,
} from "lucide-react";

import {
  getSubjects,
  createSubject,
  deleteSubject,
  updateSubject,
} from "../services/subjectService";

import ColorPicker from "../components/ColorPicker";
import { SUBJECT_COLORS } from "../constants/subjectColors";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [renameBusy, setRenameBusy] = useState(false);
  const [renameError, setRenameError] = useState("");

  const [color, setColor] = useState(SUBJECT_COLORS[0]);
  const [editColor, setEditColor] = useState(SUBJECT_COLORS[0]);

  useEffect(() => {
    let cancelled = false;

    getSubjects()
      .then((data) => {
        if (!cancelled) setSubjects(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;

    const trimmed = name.trim();
    if (!trimmed) {
      setFormError("Subject name cannot be empty");
      return;
    }

    setBusy(true);
    setFormError("");
    try {
      const created = await createSubject(trimmed, color);
      setSubjects((prev) => [...prev, created]);
      setName("");
      setColor(SUBJECT_COLORS[0]);
      setIsAdding(false);;
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(subject) {
    if (deletingId !== null) return;

    const ok = window.confirm(
      `Delete "${subject.name}"?\n\nYour past sessions stay, but they will no longer be tagged with this subject.`
    );
    if (!ok) return;

    setDeletingId(subject.id);
    setDeleteError("");
    try {
      await deleteSubject(subject.id);
      setSubjects((prev) => prev.filter((s) => s.id !== subject.id));
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  function startEdit(subject) {
    setEditingId(subject.id);
    setEditName(subject.name);
    setEditColor(subject.color);
    setRenameError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditName("");
    setRenameError("");
  }

  async function handleRename(e, subject) {
  e.preventDefault();
  if (renameBusy) return;

  const trimmed = editName.trim();
  if (!trimmed) {
    setRenameError("Subject name cannot be empty");
    return;
  }

  const nameChanged = trimmed !== subject.name;
  const colorChanged = editColor !== subject.color;
  if (!nameChanged && !colorChanged) {
    cancelEdit();
    return;
  }

  setRenameBusy(true);
  setRenameError("");
  try {
    const updated = await updateSubject(subject.id, {
      ...(nameChanged && { name: trimmed }),
      ...(colorChanged && { color: editColor }),
    });
    setSubjects((prev) =>
      prev.map((s) => (s.id === subject.id ? { ...s, ...updated } : s))
    );
    cancelEdit();
  } catch (err) {
    setRenameError(err.message);
  } finally {
    setRenameBusy(false);
  }
}

  return (
    <div className="min-h-screen text-white font-sans selection:bg-[#FC4C02] selection:text-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Top Back Navigation */}
        <div className="mb-6 flex items-center justify-between">

          {!loading && !error && (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-400">
              <Layers className="h-3.5 w-3.5 text-[#FF6B2B]" />
              <span>
                {subjects.length}{" "}
                {subjects.length === 1 ? "Subject" : "Subjects"}
              </span>
            </div>
          )}
        </div>

        {/* Main Card Container */}
        <div className="rounded-2xl border border-white/8 bg-[#0B0B0F]/85 p-6 sm:p-8 backdrop-blur-xl">
          {/* Header Div with Orange + Button on the Right */}
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B2B]">
                Focus Categories
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                My Subjects
              </h1>
              <p className="mt-1.5 text-sm text-zinc-400">
                Organize your study sessions across dedicated topics and track your focus splits.
              </p>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setIsAdding((prev) => !prev);
                setFormError("");
              }}
              aria-label="Add subject"
              className={`mt-1 flex h-18 w-20 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
                isAdding
                  ? "border-white/15 bg-white/10 text-white"
                  : "border-[#FC4C02]/40 bg-[#FC4C02]/15 text-[#FF6B2B] shadow-[0_0_20px_rgba(252,76,2,0.18)] hover:bg-[#FC4C02] hover:text-white"
              }`}
            >
              {isAdding ? (
                <X className="h-4 w-4" />
              ) : (
                <Plus className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Add Subject Form (Shown only when isAdding is true) */}
          {isAdding && (
            <form
              onSubmit={handleSubmit}
              className="mt-5 rounded-xl border border-[#FC4C02]/30 bg-[#121218] p-3.5"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <input
                  type="text"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="New subject name"
                  disabled={busy}
                  className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FC4C02]/60 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-lg bg-[#FC4C02] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#e04402] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  {busy ? "Adding..." : "Add"}
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Color
                </span>
                <ColorPicker value={color} onChange={setColor} disabled={busy} />
              </div>

              {formError && (
                <p className="mt-2.5 font-mono text-xs text-red-400">
                  {formError}
                </p>
              )}
            </form>
          )}

          {/* Subjects List */}
          <div className="mt-6">
            {deleteError && (
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 font-mono text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] p-4 animate-pulse"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-10 w-10 rounded-xl bg-white/8" />
                      <div className="space-y-2">
                        <div className="h-4 w-36 rounded bg-white/10" />
                        <div className="h-3 w-24 rounded bg-white/5" />
                      </div>
                    </div>
                    <div className="h-6 w-14 rounded-md bg-white/5" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 font-mono text-sm text-red-400">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            ) : subjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FC4C02]/30 bg-[#FC4C02]/10 text-[#FF6B2B]">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-white">
                  No subjects yet
                </h2>
                <p className="mt-1 max-w-sm text-sm text-zinc-400">
                  Click the <span className="font-mono text-[#FF6B2B]">+</span> button above to add your first study subject.
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {subjects.map((s, index) => (
                  <li
                    key={s.id}
                    className="group relative flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] p-4 transition-all duration-200 hover:border-[#FC4C02]/40 hover:bg-white/[0.04]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          color: s.color,
                          borderColor: `${s.color}66`,
                          backgroundColor: `${s.color}1A`,
                        }}
                      >
                        <BookOpen className="h-4 w-4" />
                      </div>

                      {editingId === s.id ? (
                        <form
                          onSubmit={(e) => handleRename(e, s)}
                          className="min-w-0"
                        >
                          <input
                            type="text"
                            autoFocus
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") cancelEdit();
                            }}
                            disabled={renameBusy}
                            className="w-full min-w-0 rounded-lg border border-[#FC4C02]/50 bg-black/40 px-2.5 py-1.5 text-sm text-white outline-none disabled:opacity-50"
                          />
                          <div className="mt-2">
                            <ColorPicker
                              value={editColor}
                              onChange={setEditColor}
                              disabled={renameBusy}
                            />
                          </div>
                          {renameError && (
                            <p className="mt-1.5 font-mono text-[11px] text-red-400">
                              {renameError}
                            </p>
                          )}
                        </form>
                      ) : (
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-[#FF6B2B]">
                            {s.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                            <Clock className="h-3 w-3 text-zinc-600" />
                            {s.targetHours
                              ? `Goal: ${s.targetHours}h / wk`
                              : "Active Focus Topic"}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="ml-3 flex shrink-0 items-center gap-2">
                      <span className="rounded-lg border border-white/6 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-500 group-hover:text-zinc-300">
                        #{String(index + 1).padStart(2, "0")}
                      </span>

                      {editingId === s.id ? (
                        <>
                          <button
                            type="button"
                            onClick={(e) => handleRename(e, s)}
                            disabled={renameBusy}
                            aria-label="Save name"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FC4C02]/40 bg-[#FC4C02]/15 text-[#FF6B2B] transition hover:bg-[#FC4C02] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={renameBusy}
                            aria-label="Cancel rename"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 text-zinc-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEdit(s)}
                          aria-label={`Rename ${s.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 text-zinc-500 transition hover:border-[#FC4C02]/40 hover:bg-[#FC4C02]/10 hover:text-[#FF6B2B] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDelete(s)}
                        disabled={deletingId !== null}
                        aria-label={`Delete ${s.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 text-zinc-500 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                      >
                        {deletingId === s.id ? (
                          <span className="font-mono text-[10px]">...</span>
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}