import { useState } from 'react'
import ProductList from '../components/ProductList'
import SearchForm from '../components/SearchForm'
import RequestState from '../components/RequestState'
import type { PageProps } from '../types'
export default function CatalogPage({ products, favoriteIds, onToggleFavorite, loading, error }: PageProps) {
  const [search, setSearch] = useState('')
  const visibleProducts = products.filter(product => product.title.toLowerCase().includes(search.toLowerCase()))
  return <section>
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-teal-700">Найдите своё</p>
    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Каталог товаров</h1>
    <p className="mt-4 max-w-xl text-stone-600">Ищите по названию и сохраняйте понравившееся в избранное.</p>
    <SearchForm onSearch={setSearch} />
    <RequestState loading={loading} error={error} />
    {!loading && !error && <>
      <p role="status" className="mb-5 text-sm text-stone-600">Найдено: {visibleProducts.length}</p>
      {visibleProducts.length === 0 ? <p className="rounded-2xl border border-stone-200 bg-white p-8">Ничего не найдено</p> : <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />}
    </>}
  </section>
}
