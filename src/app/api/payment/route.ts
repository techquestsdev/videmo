import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
// import { stripe } from "@/lib/stripe";

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ status: 403 });

  // const priceId = process.env.STRIPE_SUBSCRIPTION_PRICE_ID;

  // const session = await stripe.checkout.sessions.create({
  //   mode: "subscription",
  //   line_items: [
  //     {
  //       price: priceId,
  //       quantity: 1,
  //     },
  //   ],
  //   success_url: `${process.env.NEXT_PUBLIC_HOST_URL}/payment?sessions_id={CHECKOUT_SESSION_ID}`,
  //   cancel_url: `${process.env.NEXT_PUBLIC_HOST_URL}/payment?cancel=true`,
  // });

  // if (session) {
  //   return NextResponse.json({
  //     status: 200,
  //     session_url: session.url,
  //     customer_id: user.id,
  //   });
  // }

  // return NextResponse.json({ status: 500 });
  return NextResponse.json({ status: 200 });
}
