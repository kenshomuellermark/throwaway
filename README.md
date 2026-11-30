# Shop checkout

The cart and card checkout for the online shop.

## Setup

1. Install Node.js 20 or later.
2. Install the dependencies: `npm install`
3. Copy `.env.example` to `.env` and set `STRIPE_SECRET_KEY` to your Stripe **test mode** secret key
   (it starts with `sk_test_`).
4. Start the app: `npm run dev`, then open http://localhost:5173
5. Run the tests: `npm test`

Use Stripe's test card `4242 4242 4242 4242` for a successful payment and `4000 0000 0000 0002` for a declined one.
