import { ShieldCheck, Sparkles, Zap, Wind } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const badges = [
  { icon: ShieldCheck, label: 'Kills 99.9% of Germs' },
  { icon: Sparkles, label: 'Whitens & Brightens' },
  { icon: Zap, label: '10X Cleaning Power' },
  { icon: Wind, label: 'Fresh Scent Guaranteed' },
]

export default function TrustBadges() {
  const ref = useReveal()

  return (
    <section className="bg-navy">
      <div
        ref={ref}
        className="reveal max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {badges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-white">
            <Icon size={22} className="text-citrus shrink-0" />
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
