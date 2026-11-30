// Charges a card through Stripe in test mode. Returns { accepted, reason }.
const STRIPE_URL = 'https://api.stripe.com/v1/payment_intents'

export async function chargeCard({ amountCents, paymentMethodId }) {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key || !key.startsWith('sk_test_')) {
    throw new Error('Set a Stripe test mode key (sk_test_…) in STRIPE_SECRET_KEY')
  }
  const response = await fetch(STRIPE_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      amount: String(amountCents),
      currency: 'usd',
      payment_method: paymentMethodId,
      confirm: 'true',
    }),
  })
  const data = await response.json()
  if (data.status === 'succeeded') return { accepted: true }
  return { accepted: false, reason: data.error?.decline_code || data.error?.message || 'Payment failed' }
}
