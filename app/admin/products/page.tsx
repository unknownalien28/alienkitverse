import { requireAdmin } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export default async function AdminProductsPage() {
  const session = await requireAdmin();
  if (!session) {
    return (
      <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <p className="mt-2 text-white/70">
          Access denied. <a className="underline text-white" href="/login">Login</a>
        </p>
      </main>
    );
  }

  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Admin • Products</h1>
            <p className="mt-1 text-sm text-white/60">Add, edit, delete products.</p>
          </div>
          <a
            href="/admin/products/new"
            className="rounded-2xl bg-[#39FF14]/90 px-5 py-3 text-sm font-semibold text-black hover:bg-[#39FF14]"
          >
            + New Product
          </a>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-white/70">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Club</th>
                <th className="px-4 py-3 text-left">Version</th>
                <th className="px-4 py-3 text-left">Price (NGN)</th>
                <th className="px-4 py-3 text-left">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-white/10">
                  <td className="px-4 py-3">{p.name}</td>
                  <td className="px-4 py-3 text-white/70">{p.club}</td>
                  <td className="px-4 py-3 text-white/70">{p.version}</td>
                  <td className="px-4 py-3">{p.priceNGN.toLocaleString()}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3 text-right">
                    <a className="underline mr-3" href={`/admin/products/${p.id}/edit`}>Edit</a>
                    <a className="underline text-red-300" href={`/admin/products/${p.id}/delete`}>Delete</a>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td className="px-4 py-10 text-center text-white/60" colSpan={6}>
                    No products yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-sm text-white/60">
          Logged in as: {(session.user as any).email} • Role: {(session.user as any).role}
        </div>
      </div>
    </main>
  );
}