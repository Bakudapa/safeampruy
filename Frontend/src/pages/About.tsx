import SectionWrapper from '../components/SectionWrapper'
import { teamImage } from '../assets/images'

const aboutHighlights = [
  'Batch kecil dibuat setiap pagi menggunakan hydraulic cold-press untuk menjaga densitas nutrisi.',
  'Rantai pasok transparan dengan bahan organik dari petani lokal yang kami kenal langsung.',
  'Program langganan mingguan & corporate wellness untuk pantry sehat di kantor.',
]

const About = () => {
  return (
    <>
      <SectionWrapper
        eyebrow="Our Story"
        title="Safea diciptakan untuk kamu yang ingin rasa enak tanpa kompromi nutrisi."
        description="Kami memulai Safea dari dapur rumah tahun 2018. Visi kami sederhana: bikin juice sehat yang terasa modern, clean, dan bisa dinikmati setiap hari tanpa rasa bersalah."
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6 text-slate-600">
            {aboutHighlights.map((item) => (
              <p key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-primary" />
                {item}
              </p>
            ))}
            <div className="rounded-3xl bg-brand-light/60 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-primary/70">Visi</p>
              <p className="mt-3 text-lg font-semibold text-brand-primary">
                Membuat wellbeing terasa effortless melalui juice fungsional yang dikurasi oleh tim nutrisionis.
              </p>
            </div>
          </div>
          <div className="glass-panel rounded-[36px] p-4">
            <img src={teamImage} alt="Safea Team" className="rounded-[28px] object-cover" />
          </div>
        </div>
      </SectionWrapper>

      <div className="relative bg-gradient-to-b from-blue-50 via-cyan-50 to-slate-100">
        <SectionWrapper
          eyebrow="Values"
          title="Nilai yang kami pegang"
          description="Setiap botol Safea dibuat dengan standar food safety setara dapur restoran."
        >
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Transparency', desc: 'Bahan ditulis jelas. Tidak ada gula tambahan, tidak ada konsentrat.' },
              { title: 'Freshness', desc: 'Diproses maksimal 6 jam sebelum dikirim, disimpan pada suhu 4°C.' },
              { title: 'Sustainability', desc: 'Botol kaca reusable dan kemasan daur ulang untuk pengiriman.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/70 bg-white/90 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-sm uppercase tracking-[0.2em] text-brand-primary/60">{item.title}</p>
                <p className="mt-3 text-base text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </>
  )
}

export default About

