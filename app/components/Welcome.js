import Image from "next/image";

const bullets = [
  "Explore breathtaking views",
  "Savor authentic flavors",
  "Celebrate in style",
  "Unwind in comfort — right here at Telepolis Village.",
];

export default function Welcome() {
  return (
    <section id="welcome" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── LEFT: image collage ── */}
        <div className="relative h-[420px] sm:h-[520px] lg:h-[600px]">
          {/* Primary image */}
          <div className="absolute top-0 left-0 w-[72%] h-[75%] rounded-sm overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80"
              alt="Konoin highlands landscape"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Secondary overlapping image */}
          <div className="absolute bottom-0 right-0 w-[62%] h-[58%] rounded-sm overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
              alt="Comfortable resort room interior"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Accent element */}
          <div
            className="absolute top-12 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gold opacity-80"
            aria-hidden
          />
        </div>

        {/* ── RIGHT: text ── */}
        <div className="lg:pl-6 px-0">
          {/* Eye-brow */}
          <p className="font-heading text-gold text-sm tracking-[0.4em] uppercase mb-3 flex items-center gap-3">
            <span className="block w-8 h-0.5 bg-gold" />
            Welcome to Telepolis Village
          </p>

          {/* Main heading */}
          <h2 className="font-heading text-forest font-bold text-4xl md:text-5xl uppercase leading-tight mb-6">
            Where Serenity
            <br />
            Meets Hospitality
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Nestled in the lush highlands of Konoin, Bomet County, Telepolis Village is your
            perfect escape into nature, comfort, and culture. Whether you&rsquo;re seeking a
            peaceful retreat, planning a business getaway, or celebrating life&rsquo;s special
            moments, our resort offers an experience that blends modern amenities with the warmth
            of rural Kenya.
          </p>

          {/* Bullet list */}
          <ul className="space-y-3 mb-10">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <span className="mt-1.5 block w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          {/* CTA link */}
          <a
            href="#events"
            className="inline-flex items-center gap-2 font-heading font-bold text-sm tracking-widest uppercase text-forest border-b-2 border-forest hover:text-gold hover:border-gold transition-colors duration-200 pb-1"
          >
            More About Us
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
