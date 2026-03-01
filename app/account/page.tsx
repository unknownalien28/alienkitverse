"use client";

import { signOut, useSession } from "next-auth/react";

export default function AccountPage() {
  const { data, status } = useSession();

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white p-6">
      <h1 className="text-2xl font-semibold">Account</h1>

      {status === "loading" && <p className="mt-2 text-white/70">Loading…</p>}

      {status === "unauthenticated" && (
        <p className="mt-2 text-white/70">
          You’re not logged in.{" "}
          <a className="text-white underline" href="/login">Login</a>
        </p>
      )}

      {status === "authenticated" && (
        <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm text-white/70">Signed in as</div>
          <div className="mt-1 font-semibold">{data.user.email}</div>
          <div className="mt-1 text-xs text-white/60">Role: {(data.user as any).role}</div>

          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="mt-5 rounded-2xl bg-white/10 px-5 py-3 text-sm ring-1 ring-white/15 hover:bg-white/15"
          >
            Logout
          </button>

          <div className="mt-6 text-sm text-white/60">
            Orders: (coming next)
          </div>
        </div>
      )}
    </main>
  );
}