"use client";

import { useEffect, useMemo, useState } from "react";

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
  images: string[];
};

function formatNGN(n: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}
function formatUSD(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState("");
  const [club, setClub] = useState("All");
  const [category, setCategory] = useState("All");
  const [kitType, setKitType] = useState("All");
  const [version, setVersion] = useState("All");

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = (await res.json()) as Product[];
      setProducts(data);
      setLoading(false);
    })();
  }, []);

  const clubs = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.club)))],
    [products]
  );
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const kitTypes = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.kitType)))],
    [products]
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (club !== "All" && p.club !== club) return false;
      if (category !== "All" && p.category !== category) return false;
      if (kitType !== "All" && p.kitType !== kitType) return false;
      if (version !== "All" && p.version !== version) return false;

      if (needle) {
        const hay =
          `${p.name} ${p.club} ${p.league} ${p.season} ${p.category} ${p.kitType} ${p.version}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [products, q, club, category, kitType, version]);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <a href="/" className="text-sm font-semibold tracking-wide">
            AlienKitVerse
          </a>

          <div className="flex items-center gap-2">
            <a
              href="/account"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
            >
              Account
            </a>
            <a
              href="/cart"
              className="rounded-xl bg-[#39FF14]/90 px-4 py-2 text-sm font-semibold text-black hover:bg-[#39FF14] neon-ring"
            >
              Cart
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Shop</h1>
            <p className="mt-1 text-sm text-white/60">
              Kits, gear, and culture — premium + budget options.
            </p>
          </div>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search kits & gear…"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-white/20 md:w-[360px]"
          />
        </div>

        {/* Filters */}
        <div className="mt-5 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-4">
          <select
            value={club}
            onChange={(e) => setClub(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
          >
            {clubs.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={kitType}
            onChange={(e) => setKitType(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
          >
            {kitTypes.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>

          <select
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0B0B0F] px-3 py-3 text-sm"
          >
            {["All", "AUTHENTIC", "REPLICA"].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[320px] animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))
            : filtered.map((p) => (
                <a
                  key={p.id}
                  href={`/product/${p.id}`}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-4 neon-soft neon-hover glass-sheen hover:bg-white/10 hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/60">{p.club}</span>
                    <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70 ring-1 ring-white/15 group-hover:ring-[#39FF14]/50">
                      {p.version}
                    </span>
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images?.[0]}
                    alt={p.name}
                    className="mt-3 h-44 w-full rounded-2xl object-contain transition duration-300 group-hover:scale-[1.04] drop-shadow-[0_18px_55px_rgba(0,0,0,0.55)]"
                  />

                  <div className="mt-3 text-sm font-semibold">{p.name}</div>

                  <div className="mt-1 text-sm text-white/70">
                    {formatNGN(p.priceNGN)}{" "}
                    <span className="text-white/50">({formatUSD(p.priceUSD)})</span>
                  </div>

                  <div className="mt-1 text-xs text-white/50">
                    {p.category} • {p.kitType} • {p.season}
                  </div>

                  <div className="mt-2 text-xs text-white/50">
                    {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                  </div>
                </a>
              ))}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
            No products match your filters.
          </div>
        )}
      </main>
    </div>
  );
}