import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t border-white/60 bg-white/70 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm text-slate-600 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-semibold text-brand-primary">Safea Cold-Pressed Juice</h3>
          <p className="mt-3 max-w-sm text-slate-500">
            Clean, cold-pressed juice yang dibuat harian dari bahan lokal organik. Fresh, mindful, dan penuh energi
            baik.
          </p>
        </div>

        <div>
          <p className="font-semibold text-brand-primary">Hubungi Kami</p>
          <ul className="mt-3 space-y-2">
            <li>Jl. Raya Bojongsoang No.196b, Lengkong, Kec. Bojongsoang, Kabupaten Bandung, Jawa Barat 40287</li>
            <li>Senin - Sabtu · 07:00 - 20:00</li>
            <li>WA: +62 812-1486-9650</li>
            <li>@safeajuice</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-brand-primary">Navigasi</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {['Home', 'Menu', 'Blog','About', 'Contact', 'Order'].map((item) => (
              <Link key={item} to={`/${item === 'Home' ? '' : item.toLowerCase()}`} className="hover:text-brand-primary">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/60 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Safea Cold-Pressed Juice · All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

