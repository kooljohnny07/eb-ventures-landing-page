import { Mail, Phone } from 'lucide-react'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="reveal max-w-3xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-widest uppercase text-leaf">
          Get in Touch
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-700 text-navy-deep mt-3 mb-10">
          Talk to EB Ventures directly
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="mailto:ifeolamiabeke@gmail.com"
            className="flex items-center justify-center gap-3 border border-slate-200 rounded-2xl px-6 py-5 hover:border-navy/40 hover:shadow-soft transition-all flex-1"
          >
            <Mail size={20} className="text-navy" />
            <span className="text-sm font-medium text-ink/80">
              ifeolamiabeke@gmail.com
            </span>
          </a>

          <a
            href="tel:+2347030975659"
            className="flex items-center justify-center gap-3 border border-slate-200 rounded-2xl px-6 py-5 hover:border-navy/40 hover:shadow-soft transition-all flex-1"
          >
            <Phone size={20} className="text-navy" />
            <span className="text-sm font-medium text-ink/80">
              +234 703 097 5659
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
