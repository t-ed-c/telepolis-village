"use client";

import { useState } from "react";

/* Coordinates: 0°38'40.7"S 35°19'55.1"E  ≈  -0.6447, 35.3320 */
const MAPS_URL =
  "https://www.google.com/maps?q=-0.6447,35.3320&z=15";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=-0.6447,35.3320&z=15&output=embed";

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: "Konoin, Bomet County, Kenya",
    sub: "984J+4QW · 0°38\u203240.7\"S 35°19\u203255.1\"E",
    href: MAPS_URL,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "hello@telepolisvillage.co.ke",
    href: "mailto:hello@telepolisvillage.co.ke",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "+254 717 900 000",
    sub: "+254 738 790 000",
    href: "tel:+254717900000",
    href2: "tel:+254738790000",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    /* Replace this timeout with your real form submission logic (e.g. API route) */
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-transparent border-b border-white/30 focus:border-gold outline-none text-white placeholder-white/40 text-sm py-3.5 transition-colors duration-200";

  return (
    <section id="contact" className="bg-white">
      {/* ── TOP HEADER BAND (light / topo) ── */}
      <div className="topo-bg py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-heading text-gold text-sm tracking-[0.4em] uppercase mb-3 flex items-center justify-center gap-3">
            <span className="block w-8 h-0.5 bg-gold" />
            Contact Us
            <span className="block w-8 h-0.5 bg-gold" />
          </p>

          <h2 className="font-heading text-forest font-bold text-4xl md:text-5xl uppercase leading-tight mb-5">
            Got Questions?
          </h2>

          <p className="text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
            We&rsquo;re delighted that you&rsquo;re thinking of visiting Telepolis Village.
            Whether you&rsquo;re planning a stay, looking to host an event, or simply have
            questions about our services and scenic surroundings, our team is here to assist you.
            Reach out today — we&rsquo;d love to help make your experience unforgettable.
          </p>
        </div>
      </div>

      {/* ── GOOGLE MAP EMBED ── */}
      <div className="w-full h-64 sm:h-80 bg-gray-200 relative overflow-hidden">
        <iframe
          title="Telepolis Village location"
          src={MAPS_EMBED}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 w-full h-full"
        />
        {/* Directions overlay button */}
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-forest hover:bg-forest-light text-white font-heading text-xs tracking-widest uppercase px-4 py-2.5 shadow-lg flex items-center gap-2 transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Get Directions
        </a>
      </div>

      {/* ── DARK FORM AREA ── */}
      <div className="bg-forest">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: headline + contact info */}
          <div>
            <h3 className="font-heading text-white font-bold text-3xl md:text-4xl uppercase leading-tight mb-3">
              Connect with
              <br />
              <span className="text-gold">Telepolis</span>
            </h3>
            <div className="w-10 h-0.5 bg-gold mb-8" />

            <p className="text-white/70 text-sm leading-relaxed mb-10">
              Our hospitable team is standing by to answer your questions and help you plan your
              perfect stay.
            </p>

            {/* Contact info items */}
            <ul className="space-y-6">
              {contactInfo.map(({ icon, label, value, sub, href, href2 }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="text-gold mt-0.5 flex-shrink-0">{icon}</span>
                  <div>
                    <p className="font-heading text-gold text-xs tracking-widest uppercase mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        className="text-white/80 text-sm hover:text-gold transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white/80 text-sm">{value}</p>
                    )}
                    {sub && !href2 && (
                      <p className="text-white/50 text-xs mt-0.5">{sub}</p>
                    )}
                    {sub && href2 && (
                      <a href={href2} className="text-white/50 text-xs mt-0.5 hover:text-gold transition-colors block">
                        {sub}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Decorative pattern */}
            <div className="mt-12 grid grid-cols-5 gap-2 w-40 opacity-20">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold" />
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-forest-dark/40 border border-white/10 p-8 lg:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center min-h-[320px] text-center">
                <svg
                  className="w-14 h-14 text-gold mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h4 className="font-heading text-white font-semibold text-2xl uppercase mb-2">
                  Message Sent!
                </h4>
                <p className="text-white/60 text-sm">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Row 1: name + email */}
                <div className="grid sm:grid-cols-2 gap-7">
                  <div>
                    <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                      Your Email *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 2: phone + country */}
                <div className="grid sm:grid-cols-2 gap-7">
                  <div>
                    <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+254 700 000 000"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Kenya"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                    How can we help? *
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your visit, event, or any questions you have…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold hover:bg-gold-light text-forest font-heading font-bold tracking-widest uppercase text-sm py-4 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
