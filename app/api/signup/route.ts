import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const body = await req.json();
  const name = (body?.name ?? "").trim();
  const email = (body?.email ?? "").toLowerCase().trim();
  const password = body?.password ?? "";

  if (!email || !password || password.length < 6) {
    return NextResponse.json(
      { error: "Email and password (min 6 chars) are required." },
      { status: 400 }
    );
  }

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return NextResponse.json({ error: "Email already exists." }, { status: 409 });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name: name || null,
      email,
      password: hash,
      role: "CUSTOMER",
    },
    select: { id: true, email: true, role: true, name: true },
  });

  return NextResponse.json({ user });
}