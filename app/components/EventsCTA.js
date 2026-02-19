import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    alt: "Elegant garden wedding at Telepolis Village",
  },
  {
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    alt: "Corporate retreat conference setup",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    alt: "Special celebration with lights and decor",
  },
];

export default function EventsCTA() {
  return (
    <section id="events" className="topo-bg py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── LEFT: image collage ── */}
        <div className="relative h-[400px] sm:h-[500px] order-2 lg:order-1">
          {/* Large main image */}
          <div className="absolute top-0 right-0 w-[70%] h-[65%] rounded-sm overflow-hidden shadow-xl">
            <Image
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Bottom-left accent image */}
          <div className="absolute bottom-0 left-0 w-[55%] h-[52%] rounded-sm overflow-hidden shadow-xl border-4 border-white">
            <Image
              src={galleryImages[1].src}
              alt={galleryImages[1].alt}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Small accent image */}
          <div className="absolute bottom-8 right-0 w-[28%] h-[32%] rounded-sm overflow-hidden shadow-xl border-4 border-white">
            <Image
              src={galleryImages[2].src}
              alt={galleryImages[2].alt}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Gold accent block */}
          <div className="absolute bottom-0 left-[52%] w-10 h-10 sm:w-12 sm:h-12 bg-gold opacity-70" aria-hidden />
        </div>

        {/* ── RIGHT: text ── */}
        <div className="order-1 lg:order-2">
          <p className="font-heading text-gold text-sm tracking-[0.4em] uppercase mb-3 flex items-center gap-3">
            <span className="block w-8 h-0.5 bg-gold" />
            Events &amp; Celebrations
          </p>

          <h2 className="font-heading text-forest font-bold text-4xl md:text-5xl uppercase leading-tight mb-6">
            Celebrate Your Special
            <br />
            Moments with{" "}
            <span className="text-gold">Telepolis</span>
          </h2>

          <p className="text-gray-600 text-base leading-relaxed mb-8">
            From intimate garden weddings to professional retreats, we bring your vision to life
            with elegance, charm, and dedicated service. Our versatile event spaces and
            experienced team ensure every detail is perfected — from the first enquiry to the
            final toast.
          </p>

          {/* Feature list */}
          <ul className="grid sm:grid-cols-2 gap-3 mb-10">
            {[
              "Garden Weddings",
              "Corporate Retreats",
              "Birthday Celebrations",
              "Team Building",
              "Cultural Events",
              "Private Dining",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-block bg-forest hover:bg-forest-light text-white font-heading font-semibold tracking-widest uppercase text-sm px-10 py-4 transition-colors duration-300"
          >
            Plan Your Event
          </a>
        </div>
      </div>
    </section>
  );
}
