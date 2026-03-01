"use client";

import { use, useEffect, useMemo, useState } from "react";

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
  sizesJson?: string;
  imagesJson?: string;
  sizes: string[];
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

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const text = await res.text();

        if (!res.ok) {
          setErr(text || `Failed to load products (HTTP ${res.status}).`);
          setLoading(false);
          return;
        }

        const data = (text ? JSON.parse(text) : []) as Product[];
        setProducts(data);
      } catch (e: any) {
        setErr(e?.message ?? "Failed to load products.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const product = useMemo(() => {
    return products.find((p) => p.id === id);
  }, [products, id]);

  useEffect(() => {
    if (!product) return;
    setImgIdx(0);
    setQty(1);
    setSize(product.sizes?.[0] ?? "");
  }, [product?.id]);

  const canBuy = !!product && product.stock > 0;

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <header className="border-b border-white/10 bg-[#0B0B0F]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <a href="/" className="text-sm font-semibold tracking-wide">
            AlienKitVerse
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/shop"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15"
            >
              Shop
            </a>
            <a
              href="/cart"
              className="rounded-xl bg-[#39FF14]/90 px-4 py-2 text-sm font-semibold text-black hover:bg-[#39FF14]"
            >
              Cart
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-7 h-[520px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            <div className="md:col-span-5 h-[520px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
          </div>
        ) : err ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
            {err}{" "}
            <a className="text-white underline" href="/shop">
              Back to shop
            </a>
          </div>
        ) : !product ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
            Product not found.{" "}
            <a className="text-white underline" href="/shop">
              Back to shop
            </a>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-12">
            {/* Gallery */}
            <section className="md:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/60">
                    {product.club} • {product.season}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70 ring-1 ring-white/15">
                    {product.version}
                  </span>
                </div>

                <div className="relative mt-3 overflow-hidden rounded-2xl bg-black/30 ring-1 ring-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.images?.[imgIdx] ?? product.images?.[0]}
                    alt={product.name}
                    className="h-[420px] w-full object-contain p-4"
                  />
                </div>

                {/* Thumbs */}
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {(product.images ?? []).map((src, i) => (
                    <button
                      key={src + i}
                      onClick={() => setImgIdx(i)}
                      className={`h-16 w-16 shrink-0 rounded-xl border bg-white/5 p-1 ${
                        i === imgIdx
                          ? "border-[#39FF14]/80"
                          : "border-white/10 hover:border-white/20"
                      }`}
                      aria-label={`Select image ${i + 1}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`thumb ${i + 1}`}
                        className="h-full w-full rounded-lg object-contain"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Details */}
            <section className="md:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {product.name}
                </h1>
                <p className="mt-2 text-sm text-white/70">
                  {product.category} • {product.kitType} • {product.league}
                </p>

                <div className="mt-5 rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-xs text-white/60">Price</div>
                  <div className="mt-1 text-xl font-semibold">
                    {formatNGN(product.priceNGN)}{" "}
                    <span className="text-base font-normal text-white/60">
                      ({formatUSD(product.priceUSD)})
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-white/50">
                    Stock: {product.stock > 0 ? product.stock : "Out of stock"}
                  </div>
                </div>

                {/* Size */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">Size</div>
                    <button
                      type="button"
                      className="text-xs text-white/60 hover:text-white"
                    >
                      Size guide
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(product.sizes ?? []).map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setSize(s)}
                        className={`rounded-xl px-4 py-2 text-sm ring-1 ${
                          size === s
                            ? "bg-[#39FF14]/90 text-black ring-[#39FF14]"
                            : "bg-white/5 text-white ring-white/15 hover:bg-white/10"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-5">
                  <div className="text-sm font-semibold">Quantity</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="h-10 w-10 rounded-xl bg-white/5 ring-1 ring-white/15 hover:bg-white/10"
                    >
                      −
                    </button>
                    <div className="min-w-[52px] text-center text-sm">{qty}</div>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      className="h-10 w-10 rounded-xl bg-white/5 ring-1 ring-white/15 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-1 text-xs text-white/50">
                    (Limit 10 per item)
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 grid grid-cols-1 gap-3">
                  <button
                    disabled={!canBuy}
                    onClick={() => alert("Next: add to cart logic")}
                    className={`rounded-2xl px-5 py-3 text-sm font-semibold ${
                      canBuy
                        ? "bg-[#39FF14]/90 text-black hover:bg-[#39FF14]"
                        : "cursor-not-allowed bg-white/10 text-white/40"
                    }`}
                  >
                    Add to Cart
                  </button>

                  <button
                    disabled={!canBuy}
                    onClick={() => alert("Next: buy now / checkout")}
                    className={`rounded-2xl px-5 py-3 text-sm ring-1 ${
                      canBuy
                        ? "bg-white/10 ring-white/15 hover:bg-white/15"
                        : "cursor-not-allowed bg-white/5 text-white/40 ring-white/10"
                    }`}
                  >
                    Buy Now
                  </button>
                </div>

                {/* Trust */}
                <div className="mt-6 grid gap-3 rounded-2xl bg-black/30 p-4 text-xs text-white/70 ring-1 ring-white/10">
                  <div>✅ Clear labels: Authentic vs Replica</div>
                  <div>🚚 Delivery + returns info (add later)</div>
                  <div>🔒 Secure checkout (Flutterwave later)</div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}