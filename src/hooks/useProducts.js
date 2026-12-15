import { useCallback, useEffect, useState } from 'react'
import { fetchFurniture } from '../api/products.js'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    fetchFurniture(controller.signal)
      .then((items) => {
        setProducts(items)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { products, status, retry }
}
