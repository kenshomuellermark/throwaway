// Orders API client
export async function createOrder(items, totalCents) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items, totalCents }),
  })
  return response.json() // { orderNumber }
}

// Product suggestions shown under the checkout form
export async function loadRecommendations() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000) // Wait up to 8 seconds for the suggestions service
  try {
    const response = await fetch('/api/recommendations', { signal: controller.signal })
    return await response.json()
  } finally {
    clearTimeout(timer)
  }
}
