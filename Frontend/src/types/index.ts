export type Product = {
  id: string
  name: string
  description: string
  price_full: number
  price_mix: number
  category: string
  image_url: string
  ingredients?: string[]
  benefits?: string
  is_available: boolean
  created_at?: string
  updated_at?: string
  tags?: string[]
  isBestSeller?: boolean
}

export type ContactPayload = {
  name: string
  email: string
  message: string
}

export type OrderPayload = {
  customer_name: string
  customer_email: string
  customer_phone: string
  total_price: number
  items: OrderItem[]
}

export type OrderItem = {
  product_id: string
  quantity: number
  size: 'full' | 'mix'
  price: number
}

export type BlogArticle = {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  category: string
  image_url: string
  published_date: string
  read_time: number
  tags?: string[]
}

