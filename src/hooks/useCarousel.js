import { useState } from 'react'

export default function useCarousel(length, start = 0) {
  const [index, setIndex] = useState(start)
  const next = () => setIndex((i) => (i + 1) % length)
  // Returns the item position `offset` steps from the active one, wrapping around.
  const at = (offset) => (index + offset + length) % length
  return { index, setIndex, next, at }
}
