import { PrismaClient, ProductVersion } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // wipe existing products (safe for local dev)
  await prisma.product.deleteMany();

  await prisma.product.createMany({
    data: [
      {
        name: "Barcelona El Clásico Kit 2025/26",
        club: "Barcelona",
        league: "La Liga",
        season: "2025/26",
        category: "Kits",
        kitType: "Special",
        version: ProductVersion.AUTHENTIC,
        priceNGN: 85000,
        priceUSD: 95,
        stock: 15,
        sizesJson: JSON.stringify(["S", "M", "L", "XL"]),
        imagesJson: JSON.stringify(["/uploads/barca-elclasico.jpg"]),
        featured: true,
      },
      {
        name: "Barcelona Home Kit 2025/26",
        club: "Barcelona",
        league: "La Liga",
        season: "2025/26",
        category: "Kits",
        kitType: "Home",
        version: ProductVersion.REPLICA,
        priceNGN: 25000,
        priceUSD: 30,
        stock: 40,
        sizesJson: JSON.stringify(["S", "M", "L", "XL"]),
        imagesJson: JSON.stringify(["/uploads/barca-home.jpg"]),
        featured: true,
      },
    ],
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });