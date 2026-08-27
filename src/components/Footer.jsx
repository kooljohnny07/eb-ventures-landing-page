import { Mail, Phone, Instagram, Facebook } from 'lucide-react'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <img src={logo} alt="EB Fresh logo" className="h-14 w-auto mb-3 bg-white/95 rounded-lg p-1.5" />
          
          <p className="text-sm">
            Powerful clean, whiter, brighter — bleach, toilet wash and liquid
            soap by EB Ventures.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={15} />
              <a href="mailto:ifeolamiabeke@gmail.com" className="hover:text-white transition-colors">
                ifeolamiabeke@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} />
              <a href="tel:+2347030975659" className="hover:text-white transition-colors">
                +234 703 097 5659
              </a>
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} EB Ventures. All rights reserved.
      </div>
    </footer>
  )
}
