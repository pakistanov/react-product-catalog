interface RequestStateProps { loading: boolean; error: boolean }
export default function RequestState({ loading, error }: RequestStateProps) {
  if (loading) return <p role="status" className="rounded-2xl border border-stone-200 bg-white p-8 text-stone-600">Загрузка товаров…</p>
  if (error) return <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-8 text-red-800">Не удалось загрузить товары</p>
  return null
}
