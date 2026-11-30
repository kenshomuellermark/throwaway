import React from 'react'

export default function Confirmation({ orderNumber }) {
  return (
    <section className="confirmation">
      <h1>Thank you for your order</h1>
      <p>Your order number is <strong>{orderNumber}</strong>.</p>
      <p>We have sent a receipt to your email address.</p>
    </section>
  )
}
