import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get("productId");
  if (!productId) {
    return NextResponse.json({ error: "productId required" }, { status: 400 });
  }

  const reviews = await prisma.productReview.findMany({
    where: { productId, published: true },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      rating: true,
      body: true,
      reviewerName: true,
      isAnonymous: true,
      createdAt: true,
    },
  });

  const avg =
    reviews.length === 0
      ? 0
      : reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return NextResponse.json({
    reviews,
    average: Math.round(avg * 10) / 10,
    count: reviews.length,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const productId = String(body.productId || "");
    const rating = Number(body.rating);
    const content = String(body.body || "").trim();
    const isAnonymous = Boolean(body.isAnonymous);
    const name = String(body.reviewerName || "").trim();
    const email = String(body.reviewerEmail || "").trim();

    if (!productId) {
      return NextResponse.json({ error: "Product required" }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be 1–5 stars" }, { status: 400 });
    }
    if (content.length < 2) {
      return NextResponse.json({ error: "Please write a short review" }, { status: 400 });
    }
    if (!isAnonymous) {
      if (!name) {
        return NextResponse.json({ error: "Display name required" }, { status: 400 });
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: "Valid email required" }, { status: 400 });
      }
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const review = await prisma.productReview.create({
      data: {
        productId,
        rating,
        body: content.slice(0, 2000),
        isAnonymous,
        reviewerName: isAnonymous ? "Anonymous" : name.slice(0, 80),
        reviewerEmail: isAnonymous ? null : email.slice(0, 120),
        published: true,
      },
      select: {
        id: true,
        rating: true,
        body: true,
        reviewerName: true,
        isAnonymous: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not save review" }, { status: 500 });
  }
}
