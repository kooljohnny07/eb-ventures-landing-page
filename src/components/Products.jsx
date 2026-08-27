import { Check, ImageOff } from "lucide-react";
import bleachImg from "../assets/bleach.png";
import toiletWashImg from "../assets/toilet-wash.png";
import liquidSoapImg from "../assets/liquid-soap.png";
import useReveal from "../hooks/useReveal";

const products = [
  {
    name: "EB Fresh Bleach",
    tagline: "Multi-Action. Powerful clean. Whiter. Brighter.",
    image: bleachImg,
    size: "1 Litre",
    benefits: [
      "Kills 99.9% of germs",
      "Whitens & brightens fabric",
      "Disinfects hard surfaces",
      "Removes stains & odours",
    ],
  },
  {
    name: "EB Fresh Toilet Wash",
    tagline: "10X cleaning power. Thick formula, better reach.",
    image: toiletWashImg,
    size: "1 Litre",
    benefits: [
      "Kills germs on contact",
      "Removes tough stains",
      "Freshens the toilet bowl",
      "Thick formula clings to bowl",
    ],
  },
  {
    name: "EB Fresh Liquid Soap",
    tagline: "Gentle on hands, tough on grease and germs.",
    image: liquidSoapImg,
    size: "1 Litre",
    benefits: [
      "Gentle on skin with everyday use",
      "Cuts through grease effectively",
      "Long-lasting fresh scent",
      "Great for hands, dishes & surfaces",
    ],
  },
];

export default function Products() {
  const ref = useReveal();

  return (
    <section id="products" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="reveal max-w-6xl mx-auto px-6">
        <div className="max-w-xl mx-auto text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-leaf">
            Our Range
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-700 text-navy-deep mt-3">
            Three products. One standard of clean.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="rounded-3xl border border-slate-100 bg-mist/40 p-6 flex flex-col hover:shadow-soft transition-shadow"
            >
              <div className="h-56 flex items-center justify-center mb-6 rounded-2xl bg-white">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain py-4"
                  />
                ) : (
                  <div className="flex flex-col items-center text-ink/30 gap-2">
                    <ImageOff size={32} />
                    <span className="text-xs">Add product photo</span>
                  </div>
                )}
              </div>

              <h3 className="font-display text-xl font-700 text-navy-deep">
                {product.name}
              </h3>
              <p className="text-sm text-ink/60 mt-1 mb-4">{product.tagline}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {product.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-sm text-ink/80"
                  >
                    <Check size={16} className="text-leaf mt-0.5 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-navy/60 bg-navy/5 px-3 py-1 rounded-full">
                  {product.size}
                </span>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-navy hover:text-leaf transition-colors"
                >
                  Enquire →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
