import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import SectionWrapper from '../components/SectionWrapper'
import { submitOrder } from '../services/api'

const Order = () => {
  const navigate = useNavigate()
  const { items, total, clearCart, removeItem, updateQuantity } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  })

  if (items.length === 0) {
    return (
      <SectionWrapper
        eyebrow="Cart"
        title="Your Cart is Empty"
        description="Add some products to your cart before checking out."
      >
        <div className="text-center py-12">
          <p className="text-slate-600 mb-6">No items in cart yet.</p>
          <button
            onClick={() => navigate('/menu')}
            className="inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Browse Menu
          </button>
        </div>
      </SectionWrapper>
    )
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      await submitOrder({
        customer_name: form.name,
        customer_email: form.email,
        customer_phone: form.phone,
        total_price: total,
        items: items.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          size: item.size,
          price: item.price,
        })),
      })

      alert('Order berhasil! Kami akan konfirmasi melalui WhatsApp.')
      clearCart()
      setForm({ name: '', email: '', phone: '' })
      navigate('/')
    } catch (error) {
      alert('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionWrapper
      eyebrow="Checkout"
      title="Complete Your Order"
      description="Review your cart and fill in your details to complete the order."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items - 2 columns */}
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary mb-4">Your Order</h3>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-slate-200 last:border-b-0">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-brand-primary">{item.name}</h4>
                    <p className="text-sm text-slate-600">Size: {item.size === 'full' ? 'Full' : 'Mix'}</p>
                    <p className="text-sm font-semibold text-brand-primary mt-1">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product_id, item.size, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 text-sm"
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product_id, item.size, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 text-sm"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product_id, item.size)}
                      className="text-xs text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary & Form - 1 column */}
        <div className="space-y-6">
          {/* Summary */}
          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Shipping</span>
                <span className="font-semibold">Rp 15.000</span>
              </div>
              <div className="border-t border-slate-200 pt-2 mt-2">
                <div className="flex justify-between text-base">
                  <span className="font-semibold text-brand-primary">Total</span>
                  <span className="font-bold text-brand-primary">
                    Rp {(total + 15000).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Form */}
          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary mb-4">Your Details</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Phone / WhatsApp</label>
                <input
                  required
                  value={form.phone}
                  onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70"
            >
              {isSubmitting ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Order

