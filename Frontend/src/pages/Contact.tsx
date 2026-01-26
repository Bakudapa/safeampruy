import { useState } from 'react'
import type { FormEvent } from 'react'
import SectionWrapper from '../components/SectionWrapper'
import { submitContact } from '../services/api'

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    await submitContact(form)
    setIsSubmitting(false)
    setForm({ name: '', email: '', message: '' })
    alert('Pesan kamu berhasil dikirim! Tim Safea akan menghubungi dalam 1x24 jam.')
  }

  return (
    <SectionWrapper
      eyebrow="Contact"
      title="Hubungi Safea"
      description="Buka chat WhatsApp untuk order kilat atau isi formulir untuk kolaborasi & partner."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary">Direct Line</p>
          <div className="mt-4 space-y-4 text-slate-600">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Alamat</p>
                Jl. Raya Bojongsoang No.196b, Lengkong, Kec. Bojongsoang, Kabupaten Bandung, Jawa Barat 40287
              <p className="text-base font-medium text-brand-primary"></p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Jam Operasional</p>
              <p>Senin - Sabtu · 07:00 - 20:00</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Kontak</p>
              <ul className="space-y-1">
                <li>WA: +62 812-1486-9650</li>
                <li>@safeajuice</li>
              </ul>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Nama Lengkap</label>
              <input
                required
                type="text"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</label>
              <input
                required
                type="email"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Pesan</label>
              <textarea
                required
                rows={4}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-secondary/50"
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70"
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
          </button>
        </form>
      </div>
    </SectionWrapper>
  )
}

export default Contact

