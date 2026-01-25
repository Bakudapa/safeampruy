import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import SectionWrapper from '../components/SectionWrapper'
import { getProducts } from '../services/api'
import type { Product } from '../types'

const Menu = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)
      const data = await getProducts()
      setAllProducts(data)
      setIsLoading(false)
    }
    fetchProducts()
  }, [])

  const categories = useMemo(() => {
    const uniqueCategories = new Set(allProducts.map((product) => product.category))
    return ['All', ...Array.from(uniqueCategories)]
  }, [allProducts])

  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts]

    // Filter by category
    if (category !== 'All') {
      filtered = filtered.filter((product) => product.category === category)
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const keyword = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(keyword) ||
          product.description.toLowerCase().includes(keyword) ||
          product.category.toLowerCase().includes(keyword) ||
          product.ingredients?.some((ing) => ing.toLowerCase().includes(keyword))
      )
    }

    return filtered
  }, [allProducts, category, searchTerm])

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
          ) : filteredProducts.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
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

