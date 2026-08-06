import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import {
  clearCustomerSession,
  getCustomerSession,
  setCustomerSession,
} from "@/lib/customer-session";

export async function GET() {
  const session = await getCustomerSession();
  if (!session) return NextResponse.json({ customer: null });
  return NextResponse.json({ customer: session });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = String(body.action || "login");
    const email = String(body.email || "")
      .trim()
      .toLowerCase();
    const password = String(body.password || "");
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    if (action === "register") {
      if (!name) {
        return NextResponse.json({ error: "Name required" }, { status: 400 });
      }
      const existing = await prisma.storeCustomer.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json(
          { error: "An account with this email already exists" },
          { status: 409 }
        );
      }
      const passwordHash = await bcrypt.hash(password, 12);
      const customer = await prisma.storeCustomer.create({
        data: {
          email,
          passwordHash,
          name,
          phone: phone || null,
        },
      });
      await setCustomerSession({
        id: customer.id,
        email: customer.email,
        name: customer.name,
      });
      return NextResponse.json({
        customer: { id: customer.id, email: customer.email, name: customer.name },
      });
    }

    // login
    const customer = await prisma.storeCustomer.findUnique({ where: { email } });
    if (!customer) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    const valid = await bcrypt.compare(password, customer.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    await setCustomerSession({
      id: customer.id,
      email: customer.email,
      name: customer.name,
    });
    return NextResponse.json({
      customer: { id: customer.id, email: customer.email, name: customer.name },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function DELETE() {
  await clearCustomerSession();
  return NextResponse.json({ ok: true });
}
