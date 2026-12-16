import type { ClipboardEvent, KeyboardEvent } from "react";

export const inputClass =
  "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600";

export const labelClass = "text-xs font-medium text-slate-600";

export const errorClass = "mt-1 flex items-center gap-1 text-xs text-red-600";

export const cardClass =
  "scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-emerald-900/[0.03] sm:p-6";

export function blockInvalidNumberKeys(event: KeyboardEvent<HTMLInputElement>) {
  if (["e", "E", "+", "-"].includes(event.key)) {
    event.preventDefault();
  }
}

export function blockInvalidPaste(event: ClipboardEvent<HTMLInputElement>) {
  const pastedText = event.clipboardData.getData("text");

  if (!/^\d+$/.test(pastedText)) {
    event.preventDefault();
  }
}

export function blockInvalidDecimalPaste(
  event: ClipboardEvent<HTMLInputElement>,
) {
  const pastedText = event.clipboardData.getData("text").trim();

  if (!/^\d+(\.\d+)?$/.test(pastedText)) {
    event.preventDefault();
  }
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
