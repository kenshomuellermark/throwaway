import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import Checkout from './Checkout'

vi.mock('./orders', () => ({
  createOrder: vi.fn().mockResolvedValue({ orderNumber: 'A-1001' }),
  loadRecommendations: vi.fn().mockResolvedValue([]),
}))
vi.mock('./payment', () => ({
  chargeCard: vi.fn().mockResolvedValue({ accepted: false, reason: 'insufficient_funds' }),
}))

describe('checkout', () => {
  it('shows the decline reason when the card is declined', async () => {
    render(<Checkout items={[{ id: 1, name: 'Mug', price: 1200, quantity: 1 }]} paymentMethodId="pm_card_chargeDeclined" onPaid={vi.fn()} />)
    fireEvent.click(await screen.findByText('Pay by card'))
    expect(await screen.findByRole('alert')).toHaveTextContent('insufficient_funds')
  })
})
