import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { userId } = req.body;

    const session = await stripe.checkout.sessions.create({
      client_reference_id: userId,
      mode: "subscription",

      line_items: [
        {
          price: "price_1U7TOXJ5W7qWClvpqEklGzAA",
          quantity: 1,
        },
      ],

      success_url: "https://lazxr-tweaks.vercel.app/?payment=success",
      cancel_url: "https://lazxr-tweaks.vercel.app/?payment=cancelled",
    });

    return res.status(200).json({ url: session.url });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}
