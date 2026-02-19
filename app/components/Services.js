import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Accommodation",
    description:
      "Spacious, self-catering units with scenic views and a homely atmosphere.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    alt: "Comfortable resort accommodation",
    link: "#contact",
    linkLabel: "Enquire & Book",
  },
  {
    id: 2,
    title: "Dining",
    description:
      "A culinary journey through local harvests – fresh, flavorful and uniquely Telepolis.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Fresh farm-to-table dining",
    link: "#contact",
    linkLabel: "Reserve a Table",
  },
  {
    id: 3,
    title: "Events",
    description:
      "Weddings, conferences, and special celebrations – all tailored to your vision.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    alt: "Beautiful outdoor wedding setup",
    link: "#events",
    linkLabel: "Plan Your Event",
  },
  {
    id: 4,
    title: "Explore Nature",
    description:
      "Waterfalls, rivers, tea estates, and cultural gems just moments away.",
    image:
      "https://images.unsplash.com/photo-1467890947394-8171244e5410?w=800&q=80",
    alt: "Lush tea estate landscape",
    link: "#contact",
    linkLabel: "Plan a Trip",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-forest py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="font-heading text-gold text-sm tracking-[0.4em] uppercase mb-3 flex items-center justify-center gap-3">
            <span className="block w-8 h-0.5 bg-gold" />
            What We Offer
            <span className="block w-8 h-0.5 bg-gold" />
          </p>
          <h2 className="font-heading text-white font-bold text-4xl md:text-5xl uppercase leading-tight">
            Experience More at
            <br />
            <span className="text-gold">Telepolis Village</span>
          </h2>
        </div>

        {/* Card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ id, title, description, image, alt, link, linkLabel }) => (
            <a
              key={id}
              href={link}
              aria-label={`${title} – ${linkLabel}`}
              className="group relative overflow-hidden rounded-sm aspect-[4/3] sm:aspect-[3/4] cursor-pointer block"
            >
              {/* Background image */}
              <Image
                src={image}
                alt={alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                unoptimized
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(7,34,25,0.95) 0%, rgba(7,34,25,0.55) 60%, rgba(7,34,25,0.15) 100%)",
                }}
              />

              {/* Accent bar */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {/* Number */}
                <span className="font-heading text-gold/40 text-4xl font-bold leading-none block mb-2 select-none">
                  0{id}
                </span>

                <h3 className="font-heading text-gold font-bold text-2xl uppercase tracking-wide mb-3">
                  {title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {description}
                </p>

                {/* Hover arrow */}
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="font-heading text-gold text-xs tracking-widest uppercase">
                    {linkLabel}
                  </span>
                  <svg
                    className="w-4 h-4 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
