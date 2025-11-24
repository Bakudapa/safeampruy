export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  tags?: string[]
  nutrients?: string[]
  isBestSeller?: boolean
}

export type ContactPayload = {
  name: string
  email: string
  phone: string
  message: string
}

export type OrderPayload = {
  name: string
  phone: string
  productId: string
  quantity: number
  notes?: string
}

