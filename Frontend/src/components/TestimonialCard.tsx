type Testimonial = {
  name: string
  role: string
  quote: string
  avatar: string
}

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-white/70 bg-white/90 p-6 shadow-smooth/40">
      <div className="flex items-center gap-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="h-14 w-14 rounded-2xl object-cover" />
        <div>
          <p className="font-semibold text-brand-primary">{testimonial.name}</p>
          <p className="text-sm text-slate-500">{testimonial.role}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">“{testimonial.quote}”</p>
    </div>
  )
}

export default TestimonialCard

