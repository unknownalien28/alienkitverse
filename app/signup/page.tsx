"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMsg(data?.error ?? "Signup failed.");
      return;
    }

    // auto-login after signup
    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/account",
    });
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F] text-white flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <p className="mt-1 text-sm text-white/60">Track orders and checkout faster.</p>

        <label className="mt-6 block text-sm text-white/70">Name (optional)</label>
        <input className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          value={name} onChange={(e) => setName(e.target.value)} />

        <label className="mt-4 block text-sm text-white/70">Email</label>
        <input className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />

        <label className="mt-4 block text-sm text-white/70">Password</label>
        <input className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />

        {msg && <div className="mt-4 rounded-2xl bg-white/10 p-3 text-sm text-white/80">{msg}</div>}

        <button className="mt-6 w-full rounded-2xl bg-[#39FF14]/90 px-5 py-3 text-sm font-semibold text-black hover:bg-[#39FF14]">
          Sign up
        </button>

        <div className="mt-4 text-sm text-white/60">
          Already have an account?{" "}
          <a className="text-white underline" href="/login">Login</a>
        </div>
      </form>
    </main>
  );
}