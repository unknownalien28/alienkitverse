"use client";

import { useState } from "react";

type Version = "AUTHENTIC" | "REPLICA";

function parseCsv(input: string) {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function AdminNewProductPage() {
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  // core fields
  const [name, setName] = useState("");
  const [club, setClub] = useState("");
  const [league, setLeague] = useState("");
  const [season, setSeason] = useState("2025/26");
  const [category, setCategory] = useState("Kits");
  const [kitType, setKitType] = useState("Home");
  const [version, setVersion] = useState<Version>("REPLICA");

  const [priceNGN, setPriceNGN] = useState<number>(0);
  const [priceUSD, setPriceUSD] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);

  // JSON-backed fields (SQLite)
  const [sizesCsv, setSizesCsv] = useState("S,M,L,XL");
  const [imagesCsv, setImagesCsv] = useState(""); // URLs or /uploads/...
  const [featured, setFeatured] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);

    const sizes = parseCsv(sizesCsv);
    const images = parseCsv(imagesCsv);

    if (!name.trim() || !club.trim() || !league.trim()) {
      setSaving(false);
      setMsg("Name, Club, and League are required.");
      return;
    }
    if (!images.length) {
      setSaving(false);
      setMsg("Add at least 1 image URL/path.");
      return;
    }

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        club,
        league,
        season,
        category,
        kitType,
        version,
        priceNGN,
        priceUSD,
        stock,
        sizes,
        images,
        featured,
      }),
    });

    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      setMsg(data?.error ?? "Failed to create product.");
      return;
    }

    window.location.href = "/admin/products";
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">New Product</h1>
            <p className="mt-1 text-sm text-white/60">
              Add kits and gear using image URLs (fast).
            </p>
          </div>
          <a
            href="/admin/products"
            className="rounded-2xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15"
          >
            Back
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          {/* Required */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Product name *</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Barcelona Home Kit 2025/26"
                required
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Club *</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={club}
                onChange={(e) => setClub(e.target.value)}
                placeholder="Barcelona"
                required
              />
            </div>
            <div>
              <label className="text-sm text-white/70">League *</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={league}
                onChange={(e) => setLeague(e.target.value)}
                placeholder="La Liga"
                required
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Season</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                placeholder="2025/26"
              />
            </div>
          </div>

          {/* Selectors */}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm text-white/70">Category</label>
              <select
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {["Kits", "Training", "Outerwear", "Accessories", "Retro", "Deals"].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="text-sm text-white/70">Kit type</label>
              <select
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
                value={kitType}
                onChange={(e) => setKitType(e.target.value)}
              >
                {["Home", "Away", "Third", "GK", "Special", "Training Set", "Jacket", "Hoodie"].map(
                  (k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="text-sm text-white/70">Version</label>
              <select
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
                value={version}
                onChange={(e) => setVersion(e.target.value as Version)}
              >
                <option value="AUTHENTIC">AUTHENTIC</option>
                <option value="REPLICA">REPLICA</option>
              </select>
            </div>
          </div>

          {/* Prices & Stock */}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm text-white/70">Price (NGN)</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={priceNGN}
                onChange={(e) => setPriceNGN(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Price (USD)</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={priceUSD}
                onChange={(e) => setPriceUSD(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Stock</label>
              <input
                type="number"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Sizes & Images */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Sizes (comma-separated)</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={sizesCsv}
                onChange={(e) => setSizesCsv(e.target.value)}
                placeholder="S,M,L,XL"
              />
              <div className="mt-2 text-xs text-white/50">
                Example: S,M,L,XL or 28,30,32 (for shorts)
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70">Image URLs/paths *</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
                value={imagesCsv}
                onChange={(e) => setImagesCsv(e.target.value)}
                placeholder="https://.../image.jpg, /uploads/barca-home.jpg"
                required
              />
              <div className="mt-2 text-xs text-white/50">
                Separate multiple images with commas. First image is used as the main.
              </div>
            </div>
          </div>

          {/* Featured */}
          <div className="mt-5 flex items-center gap-3">
            <input
              id="featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="featured" className="text-sm text-white/70">
              Featured (shows on Hero slider)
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
            {saving ? "Saving…" : "Create Product"}
          </button>
        </form>
      </div>
    </main>
  );
}