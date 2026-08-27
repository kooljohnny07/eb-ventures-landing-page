import { Star } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const testimonials = [
  {
    quote:
      'The toilet wash actually keeps the bowl looking clean for days, not hours. It has become our house staple.',
    name: 'Chidinma A.',
    role: 'Household customer',
  },
  {
    quote:
      'We stock EB Fresh bleach in our store because customers keep asking for it by name. Reliable seller.',
    name: 'Musa I.',
    role: 'Retail stockist',
  },
  {
    quote:
      'Strong on stains but still gentle enough for daily laundry. The scent lasts well after washing too.',
    name: 'Ngozi E.',
    role: 'Household customer',
  },
]

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section className="py-20 md:py-28 bg-mist">
      <div ref={ref} className="reveal max-w-6xl mx-auto px-6">
        <div className="max-w-xl mx-auto text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-leaf">
            Trusted by Households
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-700 text-navy-deep mt-3">
            What people say after switching
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col"
            >
              <div className="flex gap-1 mb-4 text-citrus">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-sm text-ink/75 flex-1 mb-5">"{t.quote}"</p>
              <div>
                <p className="text-sm font-semibold text-navy-deep">{t.name}</p>
                <p className="text-xs text-ink/50">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
