import { Link } from 'react-router-dom'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="flex flex-col rounded-3xl border border-white/70 bg-white shadow-smooth/40 transition hover:-translate-y-1 hover:shadow-smooth">
      <div className="relative h-56 overflow-hidden rounded-3xl rounded-b-none">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
        {product.isBestSeller && (
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-primary">
            Best Seller
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-brand-primary">{product.name}</h3>
            <p className="font-semibold text-brand-primary">Rp {product.price.toLocaleString('id-ID')}</p>
          </div>
          <p className="mt-2 text-sm text-slate-500">{product.description}</p>
        </div>

        {product.tags && (
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-brand-primary">
            {product.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="rounded-full bg-brand-light/60 px-3 py-1 text-xs font-medium text-brand-primary">
            {product.category}
          </span>
          <Link
            to="/order" 
            className="text-sm font-semibold text-brand-primary underline-offset-4 hover:underline"
            state={{ productId: product.id }}
          >
            Order Sekarang →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

