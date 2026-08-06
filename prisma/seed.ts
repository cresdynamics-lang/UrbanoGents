import { PrismaClient, Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const placeholder = (label: string, color = "B8935A") =>
  `https://placehold.co/800x1000/${color}/FFFFFF/png?text=${encodeURIComponent(label)}`;

async function main() {
  // Always seed the canonical admin account
  const email = "admin@urbanogents.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, name: "Urbano Admin" },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  const categoryDefs = [
    { name: "Linen Pants", slug: "linen-pants", sortOrder: 1 },
    { name: "Linen Shirts", slug: "linen-shirts", sortOrder: 2 },
    { name: "Polo Shirts", slug: "polo-shirts", sortOrder: 3 },
    { name: "Formal Shirts", slug: "formal-shirts", sortOrder: 4 },
    { name: "Oxford Shirts", slug: "oxford-shirts", sortOrder: 5 },
    { name: "Dress Shirts", slug: "dress-shirts", sortOrder: 6 },
    { name: "Business Shirts", slug: "business-shirts", sortOrder: 7 },
    { name: "Cardigans", slug: "cardigans", sortOrder: 8 },
    { name: "Sandals", slug: "sandals", sortOrder: 9 },
    { name: "Shorts", slug: "shorts", sortOrder: 10 },
    { name: "Suits", slug: "suits", sortOrder: 11 },
    { name: "Trousers", slug: "trousers", sortOrder: 12 },
  ];

  const categories = [];
  for (const cat of categoryDefs) {
    categories.push(
      await prisma.category.upsert({
        where: { slug: cat.slug },
        update: { name: cat.name, sortOrder: cat.sortOrder, active: true },
        create: {
          ...cat,
          active: true,
          image: placeholder(cat.name, "0B0B0C"),
        },
      })
    );
  }

  const linenPants = categories.find((c) => c.slug === "linen-pants")!;
  const linenShirts = categories.find((c) => c.slug === "linen-shirts")!;
  const polos = categories.find((c) => c.slug === "polo-shirts")!;
  const formalShirts = categories.find((c) => c.slug === "formal-shirts")!;
  const oxfordShirts = categories.find((c) => c.slug === "oxford-shirts")!;
  const dressShirts = categories.find((c) => c.slug === "dress-shirts")!;
  const businessShirts = categories.find((c) => c.slug === "business-shirts")!;
  const cardigans = categories.find((c) => c.slug === "cardigans")!;
  const sandals = categories.find((c) => c.slug === "sandals")!;

  const products = [
    {
      name: "Classic Linen Trouser",
      slug: "classic-linen-trouser",
      description:
        "Tailored linen trousers with a clean drape. Built for Nairobi heat without losing structure.",
      fabricCare:
        "100% linen. Machine wash cold on gentle. Hang dry. Warm iron if needed. Do not bleach.",
      price: new Prisma.Decimal(4500),
      salePrice: new Prisma.Decimal(3800),
      isNewArrival: true,
      isBestSeller: true,
      categoryIds: [linenPants.id],
      colors: [
        { name: "Camel", hex: "#B8935A" },
        { name: "Black", hex: "#0B0B0C" },
        { name: "Ivory", hex: "#F7F5F2" },
      ],
      sizes: ["30", "32", "34", "36", "38"],
      imageLabels: ["Front", "Side", "Detail", "Back"],
      onSale: true,
    },
    {
      name: "Relaxed Linen Shirt",
      slug: "relaxed-linen-shirt",
      description:
        "Breathable open-collar linen shirt with a soft wash and relaxed fit through the body.",
      fabricCare:
        "100% linen. Cold wash. Hang dry. Steam or iron on medium. Avoid tumble dry.",
      price: new Prisma.Decimal(4200),
      salePrice: null,
      isNewArrival: true,
      isBestSeller: false,
      categoryIds: [linenShirts.id],
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Sage", hex: "#8A9A7B" },
        { name: "Navy", hex: "#1B2430" },
      ],
      sizes: ["S", "M", "L", "XL"],
      imageLabels: ["Front", "Collar", "Fabric", "Back"],
      onSale: false,
    },
    {
      name: "Essential Pique Polo",
      slug: "essential-pique-polo",
      description:
        "Structured pique polo with a refined collar and masculine cut. Everyday premium basics.",
      fabricCare: "Cotton pique. Wash cold. Tumble low or hang dry. Do not iron logo.",
      price: new Prisma.Decimal(3200),
      salePrice: new Prisma.Decimal(2700),
      isNewArrival: false,
      isBestSeller: true,
      categoryIds: [polos.id],
      colors: [
        { name: "Black", hex: "#0B0B0C" },
        { name: "Camel", hex: "#B8935A" },
        { name: "Olive", hex: "#5C6B4A" },
      ],
      sizes: ["S", "M", "L", "XL", "XXL"],
      imageLabels: ["Front", "Collar", "Side", "Detail"],
      onSale: true,
    },
    {
      name: "Knit Cardigan",
      slug: "knit-cardigan",
      description:
        "Lightweight knit cardigan for layering. Clean lines, soft hand-feel, evening-ready.",
      fabricCare: "Hand wash cold or gentle cycle. Lay flat to dry. Do not wring.",
      price: new Prisma.Decimal(5500),
      salePrice: null,
      isNewArrival: true,
      isBestSeller: false,
      categoryIds: [cardigans.id],
      colors: [
        { name: "Charcoal", hex: "#2A2A2C" },
        { name: "Camel", hex: "#B8935A" },
      ],
      sizes: ["S", "M", "L", "XL"],
      imageLabels: ["Front", "Knit", "Open", "Back"],
      onSale: false,
    },
    {
      name: "Leather Slide Sandal",
      slug: "leather-slide-sandal",
      description:
        "Minimal leather slides with cushioned footbed. Pair with linen for weekend ease.",
      fabricCare: "Wipe with damp cloth. Condition leather as needed. Avoid prolonged water.",
      price: new Prisma.Decimal(3800),
      salePrice: null,
      isNewArrival: false,
      isBestSeller: true,
      categoryIds: [sandals.id],
      colors: [
        { name: "Tan", hex: "#C4A574" },
        { name: "Black", hex: "#0B0B0C" },
      ],
      sizes: ["40", "41", "42", "43", "44", "45"],
      imageLabels: ["Top", "Side", "Sole", "Detail"],
      onSale: false,
    },
    {
      name: "Cuban Collar Linen Shirt",
      slug: "cuban-collar-linen-shirt",
      description:
        "Short-sleeve cuban collar in washed linen. Sharp enough for dinner, easy enough for day.",
      fabricCare: "100% linen. Cold gentle wash. Hang dry. Medium iron.",
      price: new Prisma.Decimal(4000),
      salePrice: new Prisma.Decimal(3400),
      isNewArrival: true,
      isBestSeller: false,
      categoryIds: [linenShirts.id],
      colors: [
        { name: "Sand", hex: "#D4C4A8" },
        { name: "Black", hex: "#0B0B0C" },
      ],
      sizes: ["S", "M", "L", "XL"],
      imageLabels: ["Front", "Collar", "Sleeve", "Back"],
      onSale: true,
    },
    {
      name: "Classic Oxford Formal Shirt",
      slug: "classic-oxford-formal-shirt",
      description:
        "Crisp oxford weave with a structured collar. Boardroom-ready, built for long days.",
      fabricCare: "Cotton oxford. Machine wash cold. Hang dry. Hot iron while damp.",
      price: new Prisma.Decimal(4800),
      salePrice: null,
      isNewArrival: true,
      isBestSeller: true,
      categoryIds: [formalShirts.id, oxfordShirts.id, businessShirts.id],
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Sky", hex: "#B8C9D9" },
        { name: "Navy", hex: "#1B2430" },
      ],
      sizes: ["S", "M", "L", "XL", "XXL"],
      imageLabels: ["Front", "Collar", "Cuff", "Back"],
      onSale: false,
    },
    {
      name: "Slim Dress Shirt",
      slug: "slim-dress-shirt",
      description:
        "Slim formal dress shirt with a clean placket and precise fit through the torso.",
      fabricCare: "Cotton blend. Wash cold. Steam or iron medium. Do not bleach.",
      price: new Prisma.Decimal(5200),
      salePrice: new Prisma.Decimal(4500),
      isNewArrival: true,
      isBestSeller: false,
      categoryIds: [formalShirts.id, dressShirts.id],
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Black", hex: "#0B0B0C" },
      ],
      sizes: ["S", "M", "L", "XL"],
      imageLabels: ["Front", "Detail", "Sleeve", "Back"],
      onSale: true,
    },
  ];

  for (const p of products) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        fabricCare: p.fabricCare,
        price: p.price,
        salePrice: p.salePrice,
        isNewArrival: p.isNewArrival,
        isBestSeller: p.isBestSeller,
        active: true,
      },
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        fabricCare: p.fabricCare,
        price: p.price,
        salePrice: p.salePrice,
        isNewArrival: p.isNewArrival,
        isBestSeller: p.isBestSeller,
        active: true,
      },
    });

    await prisma.productCategory.deleteMany({ where: { productId: product.id } });
    await prisma.productCategory.createMany({
      data: p.categoryIds.map((categoryId) => ({
        productId: product.id,
        categoryId,
      })),
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    const viewColors = ["0B0B0C", "B8935A", "96733F", "2A2418"];
    await prisma.productImage.createMany({
      data: p.imageLabels.map((label, i) => ({
        productId: product.id,
        url: placeholder(`${p.name} ${label}`, viewColors[i % viewColors.length]),
        sortOrder: i,
      })),
    });

    await prisma.productVariant.deleteMany({ where: { productId: product.id } });
    const variants = [];
    for (const color of p.colors) {
      for (const size of p.sizes) {
        variants.push({
          productId: product.id,
          size,
          colorName: color.name,
          colorHex: color.hex,
          stockQty: 12,
          sku: `${p.slug}-${color.name}-${size}`.toUpperCase().replace(/\s+/g, "-"),
        });
      }
    }
    await prisma.productVariant.createMany({ data: variants });

    if (p.onSale) {
      await prisma.saleEntry.upsert({
        where: { productId: product.id },
        update: { runningOnAds: true },
        create: {
          productId: product.id,
          runningOnAds: true,
          adImageUrl: placeholder(`${p.name} Ad`, "96733F"),
        },
      });
    } else {
      await prisma.saleEntry.deleteMany({ where: { productId: product.id } });
    }
  }

  console.log("Seed complete.");
  console.log(`Admin: ${email} / ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
