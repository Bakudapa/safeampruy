import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [showSizeModal, setShowSizeModal] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const handleAddToCart = (size: 'full' | 'mix') => {
    const price = size === 'full' ? product.price_full : product.price_mix
    addItem({
      product_id: product.id,
      name: product.name,
      size,
      quantity,
      price,
      image_url: product.image_url,
    })
    setShowSizeModal(false)
    setQuantity(1)
  }

  return (
    <>
      <div className="flex flex-col rounded-3xl border border-white/70 bg-white shadow-smooth/40 transition hover:-translate-y-1 hover:shadow-smooth">
        <div className="relative h-56 overflow-hidden rounded-3xl rounded-b-none">
          <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
          {product.is_available === false && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <h3 className="text-lg font-semibold text-brand-primary">{product.name}</h3>
            <p className="mt-2 text-sm text-slate-500">{product.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="text-brand-primary">Full: Rp {product.price_full.toLocaleString('id-ID')}</span>
            <span className="text-brand-primary">Mix: Rp {product.price_mix.toLocaleString('id-ID')}</span>
          </div>

          <div className="mt-auto flex items-center justify-between pt-2">
            <span className="rounded-full bg-brand-light/60 px-3 py-1 text-xs font-medium text-brand-primary">
              {product.category}
            </span>
            <button
              onClick={() => setShowSizeModal(true)}
              disabled={!product.is_available}
              className="text-sm font-semibold text-brand-primary hover:text-brand-primary/80 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              + Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Size Selection Modal */}
      {showSizeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowSizeModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-semibold text-brand-primary mb-6">{product.name}</h2>

            <div className="space-y-4 mb-8">
              <div
                onClick={() => handleAddToCart('full')}
                className="p-4 border-2 border-brand-primary rounded-xl cursor-pointer hover:bg-brand-light/30 transition"
              >
                <p className="font-semibold text-brand-primary">Full Size</p>
                <p className="text-sm text-slate-600">Rp {product.price_full.toLocaleString('id-ID')}</p>
                <p className="text-xs text-slate-500 mt-1">Standard 250ml</p>
              </div>

              <div
                onClick={() => handleAddToCart('mix')}
                className="p-4 border-2 border-amber-500 rounded-xl cursor-pointer hover:bg-amber-50 transition"
              >
                <p className="font-semibold text-amber-600">Mix Size</p>
                <p className="text-sm text-slate-600">Rp {product.price_mix.toLocaleString('id-ID')}</p>
                <p className="text-xs text-slate-500 mt-1">Mix 200ml</p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100"
                >
                  −
                </button>
                <span className="text-lg font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowSizeModal(false)}
              className="w-full py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ProductCard

