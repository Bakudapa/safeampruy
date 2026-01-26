import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import Button from './Button'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/blog', label: 'Blog' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
  { path: '/order', label: 'Order' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { itemCount } = useCart()

  const toggleMenu = () => setIsOpen((prev) => !prev)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/60">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        {/* Dev badge at top-left, within padding so it's not clipped */}
        <span className="absolute top-1 left-6 text-[10px] px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200 shadow-sm">
          Dalam Tahap Pengembangan
        </span>

        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-brand-primary">
          <img
            src="/logo.jpg"
            alt="Safea Cold-Pressed Juice"
            className="h-10 w-10 rounded-2xl object-cover"
          />
          Safea Cold-Pressed Juice
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `transition-colors hover:text-brand-primary ${isActive ? 'text-brand-primary' : 'text-slate-500'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {itemCount > 0 && (
            <div className="relative">
              <button
                onClick={() => navigate('/order')}
                className="flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-primary/80 transition-colors"
              >
                🛒 Cart
                <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                  {itemCount}
                </span>
              </button>
            </div>
          )}
          <Button className="min-w-[150px]" onClick={() => navigate('/order')}>
            Order Sekarang
          </Button>
        </div>

        <button
          onClick={toggleMenu}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{isOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="lg:hidden border-t border-white/70 bg-white/90 backdrop-blur"
          >
            <nav className="flex flex-col gap-3 px-6 py-4 text-sm font-medium text-slate-700">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    setIsOpen(false)
                    if (location.pathname !== link.path) {
                      navigate(link.path)
                    }
                  }}
                  className="text-left py-2 border-b border-slate-100 last:border-b-0"
                >
                  {link.label}
                </button>
              ))}

              <Button
                className="w-full"
                onClick={() => {
                  setIsOpen(false)
                  if (location.pathname !== '/order') {
                    navigate('/order')
                  }
                }}
              >
                Order Sekarang
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
