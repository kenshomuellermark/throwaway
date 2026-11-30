import { describe, expect, it } from 'vitest'
import { cartTotal, removeItem, updateQuantity } from './cart'

const items = [
  { id: 1, name: 'Mug', price: 1200, quantity: 1 },
  { id: 2, name: 'T-shirt', price: 2500, quantity: 2 },
]

describe('cart', () => {
  it('changing a quantity updates the quantity and the total', () => {
    const updated = updateQuantity(items, 1, 3)
    expect(updated.find((i) => i.id === 1).quantity).toBe(3)
    expect(cartTotal(updated)).toBe(3 * 1200 + 2 * 2500)
  })

  it('removing an item takes it out of the total', () => {
    const updated = removeItem(items, 2)
    expect(cartTotal(updated)).toBe(1200)
  })
})
