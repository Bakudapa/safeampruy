import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import SectionWrapper from '../components/SectionWrapper'
import { getProducts, submitOrder } from '../services/api'
import type { Product } from '../types'

const Order = () => {
  const location = useLocation()
  const productIdFromState = (location.state as { productId?: string })?.productId

  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    productId: productIdFromState ?? '',
    quantity: 1,
    notes: '',
  })

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)
      const data = await getProducts()
      setProducts(data)
      setIsLoading(false)
      const fallbackId = data[0]?.id ?? ''
      setForm((prev) => ({
        ...prev,
        productId: productIdFromState ?? (prev.productId || fallbackId),
      }))
    }
    fetchProducts()
  }, [productIdFromState])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    await submitOrder(form)
    setIsSubmitting(false)
    alert('Pesanan kamu masuk! Tim Safea akan konfirmasi pembayaran melalui WhatsApp.')
    setForm((prev) => ({ ...prev, name: '', phone: '', notes: '' }))
  }

  return (
    <SectionWrapper
      eyebrow="Order"
      title="Form Pemesanan Safea"
      description="Pilih varian favoritmu dan tulis jumlah botol. Kami akan hubungi via WhatsApp untuk konfirmasi."
    >
      <form onSubmit={handleSubmit} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Nama</label>
            <input
              required
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">No. HP / WA</label>
            <input
              required
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Produk</label>
            <select
              required
              disabled={isLoading}
              value={form.productId}
              onChange={(event) => setForm((prev) => ({ ...prev, productId: event.target.value }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50 disabled:bg-slate-100"
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} — Rp {product.price.toLocaleString('id-ID')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Jumlah</label>
            <input
              type="number"
              min={1}
              value={form.quantity}
              onChange={(event) => setForm((prev) => ({ ...prev, quantity: Number(event.target.value) }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Catatan</label>
            <textarea
              rows={4}
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70"
        >
          {isSubmitting ? 'Memproses...' : 'Kirim Order'}
        </button>
      </form>
    </SectionWrapper>
  )
}

export default Order

