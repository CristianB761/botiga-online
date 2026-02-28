import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/api/stripe/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency } = req.body;

    const amountInMinor = Math.round(Number(amount) * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInMinor,
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: { source: "react-demo" },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error("Error creando PaymentIntent:", err);
    res.status(500).json({ error: "No s'ha pogut crear el PaymentIntent" });
  }
});

const port = process.env.PORT || 4242;
app.listen(port, () => console.log(`Servidor escoltant a http://localhost:${port}`));