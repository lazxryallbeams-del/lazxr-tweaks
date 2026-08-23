import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error("Webhook verification failed:", error.message);

    return res.status(400).json({
      error: `Webhook Error: ${error.message}`,
    });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    const userId = session.client_reference_id;

    if (!userId) {
      console.error("No Supabase user ID attached to checkout.");
      return res.status(400).json({
        error: "Missing user ID",
      });
    }

    const subscriptionId = session.subscription
      ? String(session.subscription)
      : null;

    const customerId = session.customer
      ? String(session.customer)
      : null;

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: userId,
        is_premium: true,
        stripe_customer_id: customerId,
        stripe_subscription_id: subscriptionId,
      });

    if (error) {
      console.error("Supabase update failed:", error);

      return res.status(500).json({
        error: "Failed to update Premium status",
      });
    }

    console.log(`LAZXR PRO activated for user ${userId}`);
  }

  return res.status(200).json({
    received: true,
  });
}
