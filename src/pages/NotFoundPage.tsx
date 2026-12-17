import { Link } from 'react-router-dom'
export default function NotFoundPage() {
  return <section className="rounded-2xl border border-stone-200 bg-white p-8 sm:p-12">
    <p className="mb-4 text-sm font-semibold text-teal-700">404</p>
    <h1 className="mb-6 text-3xl font-bold">Маршрут не найден</h1>
    <Link to="/" className="text-teal-800 underline">Вернуться в каталог</Link>
  </section>
}
