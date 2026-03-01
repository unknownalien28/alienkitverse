"use client";

import { use, useState } from "react";

export default function AdminDeleteProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [deleting, setDeleting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onDelete() {
    setDeleting(true);
    setMsg(null);

    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      const text = await res.text();
      let data: any = null;

      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = null;
      }

      if (!res.ok) {
        setMsg(
          data?.error ??
            text ??
            `Failed to delete product (HTTP ${res.status}).`
        );
        return;
      }

      window.location.href = "/admin/products";
    } catch (e: any) {
      setMsg(e?.message ?? "Request failed. Check server/connection.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
      <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-semibold">Delete Product</h1>
        <p className="mt-2 text-white/70">This is permanent. No undo.</p>

        {msg && (
          <div className="mt-4 rounded-2xl bg-white/10 p-3 text-sm text-white/80">
            {msg}
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <a
            href="/admin/products"
            className="flex-1 rounded-2xl bg-white/10 px-5 py-3 text-center text-sm ring-1 ring-white/15 hover:bg-white/15"
          >
            Cancel
          </a>

          <button
            onClick={onDelete}
            disabled={deleting}
            className={`flex-1 rounded-2xl px-5 py-3 text-sm font-semibold ${
              deleting
                ? "bg-white/10 text-white/50"
                : "bg-red-500/90 text-white hover:bg-red-500"
            }`}
          >
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </main>
  );
}