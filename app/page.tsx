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

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = (await res.json()) as Product[];
      setProducts(data);
      setLoading(false);
    })();
  }, []);

  const featured = useMemo(
    () => products.filter((p) => p.featured && p.images?.[0]),
    [products]
  );

  const newDrops = useMemo(() => {
    // simplest: first 8 items
    return products.slice(0, 8);
  }, [products]);

  // auto slide
  useEffect(() => {
    if (featured.length <= 1) return;
    const t = setInterval(() => {
      setSlide((s) => (s + 1) % featured.length);
    }, 4500);
    return () => clearInterval(t);
  }, [featured.length]);

  // keep slide in range
  useEffect(() => {
    if (slide >= featured.length) setSlide(0);
  }, [featured.length, slide]);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <a href="/" className="text-sm font-semibold tracking-wide">
            AlienKitVerse
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/shop"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
            >
              Shop
            </a>
            <a
              href="/account"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
            >
              Account
            </a>
            <a
              href="/cart"
              className="rounded-xl bg-[#39FF14]/90 px-4 py-2 text-sm font-semibold text-black hover:bg-[#39FF14]"
              style={{
                boxShadow:
                  "0 0 0 1px rgba(57,255,20,.28), 0 0 34px rgba(57,255,20,.14)",
              }}
            >
              Cart
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* HERO */}
        <section
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          onTouchStart={(e) => ((window as any).__touchX = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (featured.length <= 1) return;
            const startX = (window as any).__touchX ?? 0;
            const endX = e.changedTouches[0].clientX;
            const dx = endX - startX;
            if (Math.abs(dx) > 40) {
              setSlide((s) =>
                dx > 0
                  ? (s - 1 + featured.length) % featured.length
                  : (s + 1) % featured.length
              );
            }
          }}
        >
          <div className="absolute inset-0 opacity-60 blur-3xl"
               style={{
                 background:
                   "radial-gradient(circle at 30% 20%, rgba(57,255,20,.18), transparent 55%), radial-gradient(circle at 80% 60%, rgba(255,255,255,.10), transparent 55%)",
               }}
          />

          <div className="relative p-6 md:p-10">
            <div className="text-xs text-white/60">New Season Drops</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Premium kits. Street energy.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              Authentic + Replica. Jerseys, training, and gear — clean UX, fast checkout.
            </p>

            <div className="mt-6">
              {loading ? (
                <div className="h-[320px] animate-pulse rounded-3xl border border-white/10 bg-black/20" />
              ) : featured.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-black/20 p-10 text-white/70">
                  No featured products yet. Go to Admin and tick “Featured”.
                </div>
              ) : (
                <div className="relative h-[360px]">
                  {featured.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`absolute inset-0 transition-all duration-500 ${
                        idx === slide
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-[0.985] pointer-events-none"
                      }`}
                    >
                      <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="flex flex-col justify-center">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-white/60">{p.club}</span>
                            <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70 ring-1 ring-white/15">
                              {p.version}
                            </span>
                            <span className="text-xs text-white/50">{p.season}</span>
                          </div>

                          <div className="mt-3 text-xl font-semibold">{p.name}</div>

                          <div className="mt-2 text-sm text-white/70">
                            {formatNGN(p.priceNGN)}{" "}
                            <span className="text-white/50">({formatUSD(p.priceUSD)})</span>
                          </div>

                          <div className="mt-5 flex gap-3">
                            <a
                              href={`/product/${p.id}`}
                              className="rounded-2xl bg-[#39FF14]/90 px-5 py-3 text-sm font-semibold text-black hover:bg-[#39FF14]"
                              style={{
                                boxShadow:
                                  "0 0 0 1px rgba(57,255,20,.28), 0 0 34px rgba(57,255,20,.14)",
                              }}
                            >
                              Shop Now
                            </a>
                            <a
                              href="/shop"
                              className="rounded-2xl bg-white/10 px-5 py-3 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
                            >
                              Browse all
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center justify-center">
                          <div className="relative w-full max-w-md">
                            <div
                              className="absolute -inset-6 rounded-[40px] opacity-60 blur-2xl"
                              style={{
                                background:
                                  "radial-gradient(circle at 50% 50%, rgba(57,255,20,.20), transparent 60%)",
                              }}
                            />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.images?.[0]}
                              alt={p.name}
                              className="relative h-[300px] w-full rounded-3xl object-contain p-4 transition duration-300 hover:scale-[1.02]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* dots */}
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {featured.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`h-2 w-2 rounded-full transition ${
                          i === slide ? "bg-[#39FF14]" : "bg-white/20 hover:bg-white/35"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>

                  {/* arrows */}
                  {featured.length > 1 && (
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button
                        onClick={() =>
                          setSlide((s) => (s - 1 + featured.length) % featured.length)
                        }
                        className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
                        aria-label="Previous"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setSlide((s) => (s + 1) % featured.length)}
                        className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 neon-hover"
                        aria-label="Next"
                      >
                        →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* NEW DROPS */}
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">New Drops</h2>
              <p className="mt-1 text-sm text-white/60">
                Latest kits + gear from the current season.
              </p>
            </div>
            <a href="/shop" className="text-sm text-white/70 hover:text-white underline">
              View all
            </a>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-[320px] animate-pulse rounded-3xl border border-white/10 bg-white/5"
                  />
                ))
              : newDrops.map((p) => (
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
                  </a>
                ))}
          </div>
        </section>
      </main>
    </div>
  );
}