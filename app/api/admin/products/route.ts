import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/authOptions";

export const runtime = "nodejs";

function isAdmin(session: any) {
  return session?.user && (session.user as any).role === "ADMIN";
}

export async function PUT(
  req: Request,
  ctx: { params?: { id?: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!isAdmin(session)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();

    // ✅ robust: use route param, fallback to body.id
    const productId = ctx?.params?.id ?? body?.id;

    if (!productId || typeof productId !== "string") {
      return NextResponse.json(
        { error: "Missing product id (route param and body.id are empty)." },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        name: body.name,
        club: body.club,
        league: body.league,
        season: body.season,
        category: body.category,
        kitType: body.kitType,
        version: body.version,
        priceNGN: Number(body.priceNGN),
        priceUSD: Number(body.priceUSD),
        stock: Number(body.stock ?? 0),
        sizesJson: JSON.stringify(body.sizes ?? []),
        imagesJson: JSON.stringify(body.images ?? []),
        featured: Boolean(body.featured ?? false),
      },
    });

    return NextResponse.json({ product });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  ctx: { params?: { id?: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!isAdmin(session)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const productId = ctx?.params?.id;

    if (!productId || typeof productId !== "string") {
      return NextResponse.json(
        { error: "Missing product id in route param." },
        { status: 400 }
      );
    }

    await prisma.product.delete({ where: { id: productId } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Server error" },
      { status: 500 }
    );
  }
}