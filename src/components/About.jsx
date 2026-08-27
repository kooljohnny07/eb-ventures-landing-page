import { Leaf } from 'lucide-react'
import useReveal from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-20 md:py-28 bg-mist">
      <div
        ref={ref}
        className="reveal max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center"
      >
        <div>
          <span className="text-xs font-semibold tracking-widest uppercase text-leaf">
            Why EB Ventures
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-700 text-navy-deep mt-3 mb-5">
            Clean homes shouldn't be complicated.
          </h2>
          <p className="text-ink/70 mb-4">
            EB Ventures formulates and packages EB Fresh cleaning products —
            bleach, toilet wash and liquid soap — built for everyday households
            that need reliable, effective cleaning without the guesswork.
          </p>
          <p className="text-ink/70">
            Every bottle is made to a simple standard: kill germs, lift stains,
            and leave a scent that says the job is actually done. That
            consistency is what keeps households and retailers coming back.
          </p>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-full bg-gradient-to-br from-navy to-leaf/70 flex items-center justify-center shadow-soft mx-auto max-w-sm">
            <Leaf size={72} className="text-white" />
          </div>
          <div className="absolute inset-0 max-w-sm mx-auto rounded-full border border-white/40" />
        </div>
      </div>
    </section>
  )
}
