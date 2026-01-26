import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import SectionWrapper from '../components/SectionWrapper'
import ProductCard from '../components/ProductCard'
import TestimonialCard from '../components/TestimonialCard'
import { features, testimonials } from '../data/mockData'
import { getBestSellers } from '../services/api'
import type { Product } from '../types'
import { heroImage } from '../assets/images'

const Home = () => {
  const [bestSellers, setBestSellers] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBestSellers = async () => {
      setIsLoading(true)
      const data = await getBestSellers()
      setBestSellers(data)
      setIsLoading(false)
    }
    fetchBestSellers()
  }, [])

  return (
    <>
      <section className="hero-gradient">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary/80">Safea Juice</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-brand-dark sm:text-5xl">
              Cold-pressed juice segar setiap hari untuk tubuh yang lebih seimbang.
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Rangkaian juice sehat, tanpa gula tambahan, dibuat dari bahan organik terbaik. Rasakan energi natural yang
              fresh, clean, dan mindful.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => navigate('/menu')}>Lihat Menu</Button>
              <Button variant="secondary" onClick={() => navigate('/order')}>
                Order Sekarang
              </Button>
            </div>
            <div className="mt-10 flex gap-8 text-sm text-slate-600">
              <div>
                <p className="text-3xl font-semibold text-brand-primary">+4K</p>
                <p>Pelanggan sehat</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-brand-primary">15</p>
                <p>Varian signature</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-panel relative rounded-[32px] p-4 shadow-smooth">
              <img src={heroImage} alt="Safea Cold-Pressed Juice" className="rounded-[28px] object-cover" />
              <div className="absolute -bottom-6 left-6 rounded-3xl bg-white px-4 py-3 shadow-smooth">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Signature</p>
                <p className="text-lg font-semibold text-brand-primary">Detox Glow</p>
                <p className="text-sm text-slate-500">Kale • Lemon • Apel</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionWrapper
        id="features"
        eyebrow="Why Safea"
        title="Clean, mindful, dan transparan"
        description="Kami merancang pengalaman minum juice yang modern, fungsional, dan terasa relevan untuk gaya hidup urban kamu."
      >
            <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-secondary/20 text-brand-primary">
                ✺
              </div>
              <h3 className="mt-4 text-xl font-semibold text-brand-primary">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="best-seller"
        eyebrow="Best Seller"
        title="Favorit pelanggan Safea"
        description="Langsung terhubung ke backend kami—otomatis update begitu varian baru dirilis."
      >
        {isLoading ? (
          <p className="text-center text-slate-500">Memuat varian best seller...</p>
        ) : bestSellers.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500">Belum ada data dari backend saat ini.</p>
        )}
      </SectionWrapper>

      <SectionWrapper
        id="testimonials"
        eyebrow="Testimonials"
        title="Cerita pelanggan kami"
        description="Safea dipercaya para kreator, atlet, hingga profesional karena rasa yang clean dengan nutrisi yang tetap utuh."
        background="alt"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </SectionWrapper>

      <section className="py-16">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-brand-primary px-8 py-14 text-center text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-white/70">Ready to glow?</p>
          <h3 className="mt-4 text-3xl font-semibold">Langsung pilih paket cold-pressed kamu hari ini.</h3>
          <p className="mt-3 text-white/80">
            Delivery harian untuk area Jakarta & BSD. Custom plan tersedia untuk corporate pantry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={() => navigate('/order')} className="bg-brand-secondary">
              Order Sekarang
            </Button>
            <Link to="/contact" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold hover:bg-white/20">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

