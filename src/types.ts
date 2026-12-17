export interface Product {
  id: number
  title: string
  category: string
  price: number
}
export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}
export interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}
export interface PageProps extends ProductListProps {
  loading: boolean
  error: boolean
}
