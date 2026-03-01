import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const formatted = products.map((p) => ({
    ...p,
    sizes: JSON.parse(p.sizesJson || "[]"),
    images: JSON.parse(p.imagesJson || "[]"),
  }));

  return NextResponse.json(formatted);
}