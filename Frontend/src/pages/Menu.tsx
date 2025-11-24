import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import SectionWrapper from '../components/SectionWrapper'
import { getProducts } from '../services/api'
import type { Product } from '../types'

const Menu = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setIsLoading(true)
      const data = await getProducts({ search: searchTerm, category })
      setProducts(data)
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timeout)
  }, [searchTerm, category])

  const categories = useMemo(() => {
    const uniqueCategories = new Set(products.map((product) => product.category))
    return ['All', ...Array.from(uniqueCategories)]
  }, [products])

  return (
    <SectionWrapper
      id="menu"
      eyebrow="Menu"
      title="Menu Cold-Pressed Safea"
      description="Semua data ditarik langsung dari endpoint /products untuk memastikan informasi harga & stok selalu up-to-date."
    >
      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            type="text"
            placeholder="Cari varian..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-full border border-slate-200 px-5 py-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50 lg:max-w-md"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  category === item
                    ? 'bg-brand-primary text-white'
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-brand-primary/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          {isLoading ? (
            <p className="text-center text-slate-500">Mengambil data produk...</p>
          ) : products.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">Produk tidak ditemukan. Coba kata kunci lain.</p>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Menu

