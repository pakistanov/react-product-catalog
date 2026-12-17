import { NavLink } from 'react-router-dom'
interface NavigationProps { favoriteCount: number }
export default function Navigation({ favoriteCount }: NavigationProps) {
  return <header className="border-b border-stone-200 bg-white">
    <nav aria-label="Главная навигация" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
      <NavLink to="/" className="text-xl font-bold tracking-tight">Полка<span className="text-teal-700">.</span></NavLink>
      <div className="flex flex-wrap gap-2 text-sm font-medium">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'rounded-full bg-teal-800 px-4 py-2 text-white' : 'rounded-full px-4 py-2 hover:bg-stone-100'}>Каталог</NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? 'rounded-full bg-teal-800 px-4 py-2 text-white' : 'rounded-full px-4 py-2 hover:bg-stone-100'}>Избранное ({favoriteCount})</NavLink>
      </div>
    </nav>
  </header>
}
