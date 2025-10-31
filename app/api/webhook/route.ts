import { headers } from "next/headers";
import Stripe from "stripe";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-09-30.clover",
});

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    console.error("[STRIPE_WEBHOOK_ERROR]", error);
    return new NextResponse("Error Webhook ", { status: 500 });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const userId = session.metadata?.userId;

  if (event.type === "checkout.session.completed") {
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    await db.payment.create({
      data: {
        userId,
        amount: 1,
      },
    });

    await db.user.update({
      where: {
        userId: userId,
      },
      data: {
        hasPaid: true,
        paidAt: new Date(),
      },
    });
  }

  return new NextResponse(null, { status: 200 });
}
