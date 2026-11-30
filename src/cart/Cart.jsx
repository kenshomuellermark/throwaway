import React from 'react'
import { cartTotal, removeItem, updateQuantity } from './cart'

export default function Cart({ items, onChange }) {
  return (
    <section className="cart">
      <h1>Your cart</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span className="name">{item.name}</span>
            <input
              type="number"
              min="1"
              aria-label={`Quantity of ${item.name}`}
              value={item.quantity}
              onChange={(e) => onChange(updateQuantity(items, item.id, Number(e.target.value)))}
            />
            <button onClick={() => onChange(removeItem(items, item.id))}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="total">Total: ${(cartTotal(items) / 100).toFixed(2)}</p>
    </section>
  )
}
