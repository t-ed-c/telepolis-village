import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
        alt="Telepolis Village resort"
        fill
        priority
        className="object-cover object-center"
        unoptimized
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,34,25,0.72) 0%, rgba(7,34,25,0.55) 50%, rgba(7,34,25,0.80) 100%)",
        }}
      />

      {/* Decorative side border accent */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gold opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eye-brow */}
        <p className="font-heading text-gold text-sm md:text-base tracking-[0.4em] uppercase mb-4 animate-fade-up">
          Konoin · Bomet County · Kenya
        </p>

        {/* Main heading */}
        <h1 className="font-heading text-white font-bold text-4xl xs:text-5xl sm:text-6xl md:text-8xl lg:text-9xl uppercase leading-none tracking-tight mb-6 animate-fade-up delay-200">
          Telepolis
          <br />
          <span className="text-gold">Village</span>
        </h1>

        {/* Sub-heading */}
        <p className="text-white/90 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-4 animate-fade-up delay-400">
          A charming escape for travellers seeking comfort, nature and authentic hospitality.
        </p>

        {/* Body paragraph */}
        <p className="font-heading text-white/70 text-xs md:text-sm tracking-wide md:tracking-widest uppercase max-w-3xl mx-auto leading-relaxed md:leading-loose mb-10 animate-fade-up delay-600">
          Whether you&rsquo;re visiting for business, leisure, or a quiet retreat, Telepolis Village
          is home and an inviting resort that blend modern amenities with the warmth of rural Kenya.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 animate-fade-up delay-600">
          <Link
            href="#services"
            className="bg-forest hover:bg-forest-light border border-forest text-white font-heading font-semibold tracking-widest uppercase text-sm px-10 py-4 transition-colors duration-300 text-center"
          >
            View Gallery
          </Link>
          <a
            href="#testimonials"
            className="text-white font-heading font-semibold tracking-widest uppercase text-sm px-10 py-4 border border-white/30 hover:border-gold hover:text-gold transition-colors duration-300 underline underline-offset-4 decoration-white/50 hover:decoration-gold text-center"
          >
            Read Testimonials
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50">
        <span className="font-heading text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}
