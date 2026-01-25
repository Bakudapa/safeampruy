import axios from 'axios'
import type { ContactPayload, OrderPayload, Product } from '../types'
import { mockProducts } from '../data/mockData'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

type ProductQuery = {
  search?: string
  category?: string
}

const filterLocalProducts = (products: Product[], params?: ProductQuery) => {
  let result = [...products]

  if (params?.category && params.category !== 'All') {
    result = result.filter((product) => product.category === params.category)
  }

  if (params?.search) {
    const keyword = params.search.toLowerCase()
    result = result.filter(
      (product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.tags?.some((tag) => tag.toLowerCase().includes(keyword)),
    )
  }

  return result
}

const sanitizeParams = (params?: ProductQuery) => {
  if (!params) return undefined
  const sanitized: ProductQuery = { ...params }
  if (sanitized.category === 'All') {
    delete sanitized.category
  }
  if (!sanitized.search) {
    delete sanitized.search
  }
  return sanitized
}

export const getProducts = async (params?: ProductQuery) => {
  try {
    const { data } = await api.get<{ success: boolean; data: Product[] }>('/products', { params: sanitizeParams(params) })
    return data.data
  } catch (error) {
    console.warn('Fallback to mock products:', error)
    return filterLocalProducts(mockProducts, params)
  }
}

export const getBestSellers = async () => {
  try {
    const { data } = await api.get<{ success: boolean; data: Product[] }>('/products')
    if (data.data.length) {
      return data.data.slice(0, 3)
    }
  } catch (error) {
    console.warn('Best seller endpoint unavailable, falling back to /products', error)
  }

  const products = await getProducts()
  const bestSellers = products.filter((product) => product.isBestSeller)
  return bestSellers.length ? bestSellers : mockProducts.slice(0, 3)
}

export const submitContact = async (payload: ContactPayload) => {
  try {
    await api.post('/contact', payload)
    return { success: true }
  } catch (error) {
    console.warn('Contact API fallback:', error)
    return { success: true, fallback: true }
  }
}

export const submitOrder = async (payload: OrderPayload) => {
  try {
    await api.post('/order', payload)
    return { success: true }
  } catch (error) {
    console.warn('Order API fallback:', error)
    return { success: true, fallback: true }
  }
}

