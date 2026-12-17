import { useState } from 'react'
import type { FormEvent } from 'react'
interface SearchFormProps { onSearch: (query: string) => void }
export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = query.trim()
    if (!value) { setError('Введите название товара'); return }
    if (value.length < 2) { setError('Введите минимум 2 символа'); return }
    setError('')
    onSearch(value)
  }
  return <form onSubmit={submitSearch} noValidate className="my-8 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
    <label htmlFor="product-search" className="mb-2 block text-sm font-medium">Название товара</label>
    <div className="flex flex-col gap-3 sm:flex-row">
      <input id="product-search" type="search" value={query} onChange={event => setQuery(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'search-error' : undefined} placeholder="Например, mascara" className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />
      <button type="submit" className="rounded-xl bg-teal-800 px-6 py-3 font-medium text-white hover:bg-teal-900">Найти</button>
      <button type="button" onClick={() => { setQuery(''); setError(''); onSearch('') }} className="rounded-xl border border-stone-300 px-4 py-3 hover:bg-stone-100">Все товары</button>
    </div>
    {error && <p id="search-error" role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
  </form>
}
