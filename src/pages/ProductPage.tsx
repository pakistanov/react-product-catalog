import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { PageProps } from '../types'
export default function ProductPage({ products, favoriteIds, onToggleFavorite, loading, error }: PageProps) {
  const { id } = useParams()
  if (loading || error) return <RequestState loading={loading} error={error} />
  const product = products.find(item => String(item.id) === id)
  if (!product) return <section><h1 className="mb-6 text-3xl font-bold">Товар не найден</h1><Link to="/" className="text-teal-800 underline">Вернуться в каталог</Link></section>
  const favorite = favoriteIds.includes(product.id)
  return <section className="max-w-3xl">
    <Link to="/" className="text-sm text-teal-800 underline">← В каталог</Link>
    <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-10">
      <p className="mb-4 break-words text-sm font-medium text-teal-700">{product.category}</p>
      <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">{product.title}</h1>
      <p className="mt-8 text-sm text-stone-500">Цена</p>
      <p className="mt-1 text-4xl font-semibold tabular-nums">{product.price}</p>
      <button type="button" aria-pressed={favorite} onClick={() => onToggleFavorite(product.id)} className="mt-8 w-full rounded-xl bg-teal-800 px-5 py-3 font-medium text-white hover:bg-teal-900 sm:w-auto">{favorite ? 'Убрать из избранного' : 'В избранное'}</button>
    </div>
  </section>
}
