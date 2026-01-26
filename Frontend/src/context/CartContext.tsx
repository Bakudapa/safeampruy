import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import type { ReactNode } from 'react'

export interface CartItem {
  id: string
  product_id: string
  name: string
  size: 'full' | 'mix'
  quantity: number
  price: number
  image_url: string
}

interface CartContextType {
  items: CartItem[]
  total: number
  itemCount: number
  addItem: (item: Omit<CartItem, 'id'>) => void
  removeItem: (product_id: string, size: 'full' | 'mix') => void
  updateQuantity: (product_id: string, size: 'full' | 'mix', quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const STORAGE_KEY = 'safeampruy_cart'

  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved ? (JSON.parse(saved) as CartItem[]) : []
    } catch (error) {
      console.warn('Failed to read cart from storage:', error)
      return []
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.warn('Failed to save cart to storage:', error)
    }
  }, [items, STORAGE_KEY])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((count, item) => count + item.quantity, 0)

  const addItem = useCallback((item: Omit<CartItem, 'id'>) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.product_id === item.product_id && i.size === item.size,
      )

      if (existing) {
        return prev.map((i) =>
          i.product_id === item.product_id && i.size === item.size
            ? { ...i, quantity: i.quantity + item.quantity }
            : i,
        )
      }

      return [...prev, { ...item, id: `${item.product_id}-${item.size}-${Date.now()}` }]
    })
  }, [])

  const removeItem = useCallback((product_id: string, size: 'full' | 'mix') => {
    setItems((prev) => prev.filter((i) => !(i.product_id === product_id && i.size === size)))
  }, [])

  const updateQuantity = useCallback(
    (product_id: string, size: 'full' | 'mix', quantity: number) => {
      if (quantity <= 0) {
        removeItem(product_id, size)
        return
      }

      setItems((prev) =>
        prev.map((i) =>
          i.product_id === product_id && i.size === size ? { ...i, quantity } : i,
        ),
      )
    },
    [removeItem],
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  return (
    <CartContext.Provider value={{ items, total, itemCount, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
