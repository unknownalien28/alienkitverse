"use client";

import { use, useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  club: string;
  league: string;
  season: string;
  category: string;
  kitType: string;
  version: "AUTHENTIC" | "REPLICA";
  priceNGN: number;
  priceUSD: number;
  stock: number;
  featured: boolean;
  sizes: string[];
  images: string[];
};

function parseCsv(input: string) {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const [p, setP] = useState<Product | null>(null);

  const [sizesCsv, setSizesCsv] = useState("");
  const [imagesCsv, setImagesCsv] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = (await res.json()) as Product[];
        const found = data.find((x) => x.id === id) ?? null;

        setP(found);
        if (found) {
          setSizesCsv((found.sizes ?? []).join(","));
          setImagesCsv((found.images ?? []).join(","));
        }
      } catch (e: any) {
        setMsg(e?.message ?? "Failed to load product.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!p) return;

    setSaving(true);
    setMsg(null);

    const sizes = parseCsv(sizesCsv);
    const images = parseCsv(imagesCsv);

    try {
      const res = await fetch(`/api/admin/products/${p.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...p,
          sizes,
          images,
        }),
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
            `Failed to update product (HTTP ${res.status}).`
        );
        return;
      }

      window.location.href = "/admin/products";
    } catch (err: any) {
      setMsg(err?.message ?? "Request failed. Check server or connection.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
        <div className="mx-auto max-w-3xl h-[520px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
      </main>
    );
  }

  if (!p) {
    return (
      <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8">
          Product not found.{" "}
          <a className="underline" href="/admin/products">
            Back
          </a>
          {msg && (
            <div className="mt-4 rounded-2xl bg-white/10 p-3 text-sm text-white/80">
              {msg}
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Edit Product</h1>
            <p className="mt-1 text-sm text-white/60">{p.name}</p>
          </div>
          <a
            href="/admin/products"
            className="rounded-2xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15"
          >
            Back
          </a>
        </div>

        <form
          onSubmit={onSave}
          className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.name}
                onChange={(e) => setP({ ...p, name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Club</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bgblack/30 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.club}
                onChange={(e) => setP({ ...p, club: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">League</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.league}
                onChange={(e) => setP({ ...p, league: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Season</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.season}
                onChange={(e) => setP({ ...p, season: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm text-white/70">Category</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.category}
                onChange={(e) => setP({ ...p, category: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Kit type</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.kitType}
                onChange={(e) => setP({ ...p, kitType: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Version</label>
              <select
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
                value={p.version}
                onChange={(e) =>
                  setP({ ...p, version: e.target.value as any })
                }
              >
                <option value="AUTHENTIC">AUTHENTIC</option>
                <option value="REPLICA">REPLICA</option>
              </select>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm text-white/70">Price (NGN)</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.priceNGN}
                onChange={(e) =>
                  setP({ ...p, priceNGN: Number(e.target.value) })
                }
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Price (USD)</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.priceUSD}
                onChange={(e) =>
                  setP({ ...p, priceUSD: Number(e.target.value) })
                }
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Stock</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={p.stock}
                onChange={(e) => setP({ ...p, stock: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Sizes (comma)</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={sizesCsv}
                onChange={(e) => setSizesCsv(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">
                Images (comma URLs/paths)
              </label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={imagesCsv}
                onChange={(e) => setImagesCsv(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <input
              id="featured"
              type="checkbox"
              checked={p.featured}
              onChange={(e) => setP({ ...p, featured: e.target.checked })}
              className="h-4 w-4"
            />
            <label htmlFor="featured" className="text-sm text-white/70">
              Featured
            </label>
          </div>

          {msg && (
            <div className="mt-5 rounded-2xl bg-white/10 p-3 text-sm text-white/80">
              {msg}
            </div>
          )}

          <button
            disabled={saving}
            className={`mt-6 w-full rounded-2xl px-5 py-3 text-sm font-semibold ${
              saving
                ? "bg-white/10 text-white/50"
                : "bg-[#39FF14]/90 text-black hover:bg-[#39FF14]"
            }`}
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </form>
      </div>
    </main>
  );
}