import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
  { path: '/order', label: 'Order' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const toggleMenu = () => setIsOpen((prev) => !prev)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-brand-primary">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-secondary/20 text-brand-primary font-bold">
            S
          </span>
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

        <div className="hidden lg:flex">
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

