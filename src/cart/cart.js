// Cart state: items are { id, name, price, quantity } with prices in cents.

export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function updateQuantity(items, id, quantity) {
  return items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
}

export function removeItem(items, id) {
  // Keep the line so the customer can undo; it just drops to zero
  return items.map((item) => (item.id === id ? { ...item, quantity: 0 } : item))
}
