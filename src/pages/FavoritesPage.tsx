import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { PageProps } from '../types'
export default function FavoritesPage({ products, favoriteIds, onToggleFavorite, loading, error }: PageProps) {
  const favorites = products.filter(product => favoriteIds.includes(product.id))
  return <section>
    <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl">Избранное</h1>
    <p className="mb-8 text-stone-600">Товары, к которым хочется вернуться.</p>
    <RequestState loading={loading} error={error} />
    {!loading && !error && (favorites.length === 0 ? <p className="rounded-2xl border border-stone-200 bg-white p-8">В избранном пока ничего нет</p> : <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />)}
  </section>
}
