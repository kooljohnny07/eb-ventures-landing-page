import { ShieldCheck, Droplets, Shirt, Sparkle } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const features = [
  {
    icon: ShieldCheck,
    title: 'Deep Clean',
    desc: 'Reaches into surfaces and fabric for a clean that holds up.',
  },
  {
    icon: Droplets,
    title: 'Germ Kill',
    desc: 'Formulated to eliminate 99.9% of common household germs.',
  },
  {
    icon: Shirt,
    title: 'Whiter & Brighter',
    desc: 'Restores whites and lifts everyday stains without harsh scrubbing.',
  },
  {
    icon: Sparkle,
    title: 'Fresh Scent',
    desc: 'A clean scent that lasts long after the surface has dried.',
  },
]

export default function Features() {
  const ref = useReveal()

  return (
    <section className="py-20 md:py-28 bg-white">
      <div ref={ref} className="reveal max-w-6xl mx-auto px-6">
        <div className="max-w-xl mx-auto text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-leaf">
            Built In, Every Bottle
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-700 text-navy-deep mt-3">
            What every EB Fresh product delivers
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-100 p-6 hover:shadow-soft transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-4">
                <Icon size={22} className="text-navy" />
              </div>
              <h3 className="font-display font-700 text-navy-deep mb-1.5">
                {title}
              </h3>
              <p className="text-sm text-ink/60">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
