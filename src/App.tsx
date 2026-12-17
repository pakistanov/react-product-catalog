import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Product, ProductsResponse } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', { signal: controller.signal })
        if (!response.ok) throw new Error('HTTP error')
        const data: ProductsResponse = await response.json()
        if (!controller.signal.aborted) setProducts(data.products)
      } catch {
        if (!controller.signal.aborted) setError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadProducts()
    return () => controller.abort()
  }, [])
  function toggleFavorite(id: number) {
    setFavoriteIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }
  const shared = { products, favoriteIds, onToggleFavorite: toggleFavorite, loading, error }
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <Routes>
          <Route path="/" element={<CatalogPage {...shared} />} />
          <Route path="/favorites" element={<FavoritesPage {...shared} />} />
          <Route path="/products/:id" element={<ProductPage {...shared} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="mx-auto max-w-6xl border-t border-stone-200 px-4 py-6 text-sm text-stone-500 sm:px-8">Каталог товаров · ДЗ №5</footer>
    </div>
  )
}
