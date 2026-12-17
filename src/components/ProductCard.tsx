import { Link } from 'react-router-dom'
import type { Product } from '../types'
interface ProductCardProps { product: Product; favorite: boolean; onToggleFavorite: (id: number) => void }
export default function ProductCard({ product, favorite, onToggleFavorite }: ProductCardProps) {
  return <article className="flex h-full min-w-0 flex-col rounded-2xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md">
    <p className="mb-4 break-words text-xs font-semibold uppercase tracking-wider text-teal-700">{product.category}</p>
    <h2 className="mb-6 break-words text-lg font-semibold leading-snug"><Link to={`/products/${product.id}`} className="hover:text-teal-800 hover:underline">{product.title}</Link></h2>
    <div className="mt-auto">
      <p className="mb-5 text-2xl font-semibold tabular-nums" aria-label={`Цена: ${product.price}`}>{product.price}</p>
      <button type="button" aria-pressed={favorite} onClick={() => onToggleFavorite(product.id)} className={favorite ? 'w-full rounded-xl bg-teal-800 px-3 py-3 text-sm font-medium text-white hover:bg-teal-900' : 'w-full rounded-xl border border-stone-300 px-3 py-3 text-sm font-medium hover:border-teal-700 hover:bg-teal-50'}>{favorite ? 'Убрать из избранного' : 'В избранное'}</button>
    </div>
  </article>
}
