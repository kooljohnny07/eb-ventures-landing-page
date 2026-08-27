import { useCallback, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import beforeImg from "../assets/before.png";
import afterImg from "../assets/after.png";

export default function Hero() {
  const [position, setPosition] = useState(50);
  const trackRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const handlePointerDown = (e) => {
    dragging.current = true;
    updateFromClientX(e.clientX);
  };
  const handlePointerMove = (e) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const stopDragging = () => {
    dragging.current = false;
  };

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-mist to-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        {/* Copy */}
        <div>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-leaf bg-leaf/10 px-3 py-1 rounded-full mb-5">
            New Improved Formula
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-700 text-navy-deep leading-tight mb-5">
            Powerful Clean.
            <br />
            Whiter. Brighter.
          </h1>
          <p className="text-base md:text-lg text-ink/70 max-w-md mb-8">
            EB Ventures makes the bleach, toilet wash and liquid soap that keep
            Nigerian homes hygienic, fresh and spotless — trusted for everyday
            deep cleaning that actually lasts.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3.5 rounded-full hover:bg-navy-deep transition-colors"
            >
              Explore Products <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-navy/20 text-navy font-semibold px-6 py-3.5 rounded-full hover:bg-navy/5 transition-colors"
            >
              Become a Distributor
            </a>
          </div>
        </div>

        {/* Signature interaction: drag to reveal clean vs dirty */}
        <div>
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerLeave={stopDragging}
            className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-soft select-none cursor-ew-resize touch-none"
          >
            {/* "Before" layer (full width) */}
            <div className="absolute inset-0">
              <img
                src={beforeImg}
                alt="Before using EB Fresh"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <span className="absolute top-4 left-4 text-xs font-semibold tracking-widest uppercase bg-black/50 text-white px-3 py-1 rounded-full">
                Before
              </span>
            </div>

            {/* "After" layer (clipped by slider position) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={afterImg}
                alt="After using EB Fresh"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <span className="absolute top-4 left-4 text-xs font-semibold tracking-widest uppercase bg-navy/80 text-white px-3 py-1 rounded-full">
                After EB Fresh
              </span>
            </div>

            {/* Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                <span className="w-1 h-4 bg-navy/60 rounded-full mr-0.5" />
                <span className="w-1 h-4 bg-navy/60 rounded-full" />
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-ink/50 mt-3">
            Drag the handle — that's the EB Fresh difference.
          </p>
        </div>
      </div>
    </section>
  );
}
