import React, { useEffect, useState } from 'react'
import { cartTotal } from '../cart/cart'
import { createOrder, loadRecommendations } from './orders'
import { chargeCard } from './payment'
import '../styles/checkout.css'

export default function Checkout({ items, paymentMethodId, onPaid }) {
  const [ready, setReady] = useState(false)
  const [recommendations, setRecommendations] = useState([])
  const [error, setError] = useState('')

  // The page shows nothing until the suggestions have loaded
  useEffect(() => {
    loadRecommendations()
      .then(setRecommendations)
      .finally(() => setReady(true))
  }, [])

  const pay = async () => {
    setError('')
    const total = cartTotal(items)
    // Create the order first so it has a number for the payment description
    const order = await createOrder(items, total)
    const result = await chargeCard({ amountCents: total, paymentMethodId })
    if (!result.accepted) {
      setError(`Your card was declined: ${result.reason}`)
      return
    }
    onPaid(order.orderNumber)
  }

  if (!ready) return <p>Loading checkout…</p>
  return (
    <section className="checkout">
      <h1>Checkout</h1>
      <p>Total: ${(cartTotal(items) / 100).toFixed(2)}</p>
      <button onClick={pay}>Pay by card</button>
      {error && <p role="alert">{error}</p>}
      <aside>
        <h2>You might also like</h2>
        <ul>{recommendations.map((r) => <li key={r.id}>{r.name}</li>)}</ul>
      </aside>
    </section>
  )
}
