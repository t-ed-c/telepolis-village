"use client";

import { useState, useEffect } from "react";

/* ── Seed (always-visible) testimonials ─────────────────────── */
const SEED = [
  {
    id: "seed-1",
    name: "Sarah M.",
    role: "Leisure Traveller",
    country: "Nairobi, Kenya",
    quote:
      "Waking up to the mist rising over the tea estates was something I'll never forget. The staff made us feel completely at home — warm, attentive and genuinely welcoming. Telepolis Village is a hidden gem.",
    avatar: "SM",
    rating: 5,
    anonymous: false,
  },
  {
    id: "seed-2",
    name: "David K.",
    role: "Corporate Retreat Organiser",
    country: "Kampala, Uganda",
    quote:
      "We hosted a two-day management retreat here and everything exceeded our expectations. The conference facilities, food, and the sheer serenity of the surroundings made it our most productive offsite yet.",
    avatar: "DK",
    rating: 5,
    anonymous: false,
  },
  {
    id: "seed-3",
    name: "Amina & James W.",
    role: "Newlyweds",
    country: "Mombasa, Kenya",
    quote:
      "Our garden wedding was an absolute dream. The team went above and beyond to handle every last detail. Our guests still talk about it — the views, the food, the atmosphere. 10 out of 10.",
    avatar: "AJ",
    rating: 5,
    anonymous: false,
  },
];

const LS_KEY = "telepolis_testimonials";

/* ── Helpers ─────────────────────────────────────────────────── */
function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function avg(list) {
  if (!list.length) return 0;
  return list.reduce((s, t) => s + t.rating, 0) / list.length;
}

/* ── Sub-components ──────────────────────────────────────────── */
function StarDisplay({ rating, size = "sm" }) {
  const sz = size === "lg" ? "w-6 h-6" : "w-4 h-4";
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = i < Math.floor(rating) ? 1 : i < rating ? 0.5 : 0;
        return (
          <svg key={i} className={`${sz} text-gold`} viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`star-${i}-${size}`}>
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              fill={fill === 1 ? "currentColor" : fill === 0 ? "none" : `url(#star-${i}-${size})`}
              stroke="currentColor"
              strokeWidth={fill === 0 ? 1 : 0}
              strokeOpacity={0.4}
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        );
      })}
    </div>
  );
}

function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1" role="group" aria-label="Star rating">
      {Array.from({ length: 5 }).map((_, i) => {
        const star = i + 1;
        const active = star <= (hovered || value);
        return (
          <button
            key={star}
            type="button"
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
            className="w-8 h-8 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          >
            <svg
              className={`w-7 h-7 transition-colors duration-100 ${active ? "text-gold" : "text-white/20"}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        );
      })}
      {value > 0 && (
        <span className="ml-2 text-white/60 text-sm self-center">
          {["", "Poor", "Fair", "Good", "Great", "Excellent"][value]}
        </span>
      )}
    </div>
  );
}

function TestimonialCard({ item }) {
  const displayName = item.anonymous ? "Anonymous Guest" : item.name;
  const av = item.anonymous ? "★" : initials(item.name);
  return (
    <article className="bg-[#fafaf8] border border-gray-100 rounded-sm p-8 flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="mb-3">
        <StarDisplay rating={item.rating} />
      </div>

      <blockquote className="text-gray-600 text-sm leading-relaxed flex-1 mb-6 relative">
        <span
          className="absolute -top-3 -left-2 font-heading text-gold/20 text-7xl font-bold leading-none select-none"
          aria-hidden
        >
          &ldquo;
        </span>
        <p className="relative z-10">{item.quote}</p>
      </blockquote>

      <footer className="flex items-center gap-4 pt-4 border-t border-gray-100">
        <div className="w-11 h-11 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
          <span className="font-heading text-gold text-sm font-bold">{av}</span>
        </div>
        <div>
          <p className="font-heading text-forest font-semibold text-sm tracking-wide">
            {displayName}
          </p>
          {(item.role || item.country) && (
            <p className="text-gray-400 text-xs">
              {[item.role, item.country].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </footer>
    </article>
  );
}

/* ── Main component ──────────────────────────────────────────── */
export default function Testimonials() {
  const [userTestimonials, setUserTestimonials] = useState([]);
  const [showForm, setShowForm]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    anonymous: false,
    name: "",
    role: "",
    quote: "",
    rating: 0,
  });
  const [errors, setErrors] = useState({});

  /* Load persisted testimonials from localStorage */
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      if (Array.isArray(stored)) setUserTestimonials(stored);
    } catch {
      // ignore
    }
  }, []);

  const allTestimonials = [...SEED, ...userTestimonials];
  const overallAvg      = avg(allTestimonials);
  const totalCount      = allTestimonials.length;

  /* Rating band label */
  const ratingLabel =
    overallAvg >= 4.5 ? "Excellent" :
    overallAvg >= 3.5 ? "Great" :
    overallAvg >= 2.5 ? "Good" :
    overallAvg >= 1.5 ? "Fair" : "Poor";

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.anonymous && !form.name.trim()) e.name = "Please enter your name or post anonymously.";
    if (!form.quote.trim() || form.quote.trim().length < 20) e.quote = "Please write at least 20 characters.";
    if (!form.rating) e.rating = "Please select a star rating.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    const entry = {
      id:        `user-${Date.now()}`,
      anonymous: form.anonymous,
      name:      form.anonymous ? "" : form.name.trim(),
      role:      form.role.trim(),
      country:   "",
      quote:     form.quote.trim(),
      rating:    form.rating,
    };

    const updated = [...userTestimonials, entry];
    setUserTestimonials(updated);
    try { localStorage.setItem(LS_KEY, JSON.stringify(updated)); } catch {}

    setSubmitted(true);
    setForm({ anonymous: false, name: "", role: "", quote: "", rating: 0 });
  }

  function resetForm() {
    setSubmitted(false);
    setShowForm(false);
    setErrors({});
  }

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section header ── */}
        <div className="text-center mb-10">
          <p className="font-heading text-gold text-sm tracking-[0.4em] uppercase mb-3 flex items-center justify-center gap-3">
            <span className="block w-8 h-0.5 bg-gold" />
            Guest Stories
            <span className="block w-8 h-0.5 bg-gold" />
          </p>
          <h2 className="font-heading text-forest font-bold text-4xl md:text-5xl uppercase leading-tight">
            What Our Guests
            <br />
            <span className="text-gold">Are Saying</span>
          </h2>
        </div>

        {/* ── Overall rating banner ── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 bg-[#fafaf8] border border-gray-100 rounded-sm px-8 py-6 mb-14 shadow-sm max-w-xl mx-auto">
          <div className="text-center sm:text-left">
            <p className="font-heading text-forest text-6xl font-bold leading-none">
              {overallAvg.toFixed(1)}
            </p>
            <p className="font-heading text-gold text-xs tracking-widest uppercase mt-1">
              out of 5
            </p>
          </div>
          <div className="sm:border-l sm:border-gray-200 sm:pl-6">
            <StarDisplay rating={overallAvg} size="lg" />
            <p className="font-heading text-forest font-semibold text-sm tracking-wide mt-2">
              {ratingLabel}
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              Based on {totalCount} review{totalCount !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* ── Testimonial cards ── */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {allTestimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* ── Share your experience CTA / Form ── */}
        <div className="mt-14">
          {!showForm ? (
            <div className="text-center">
              <button
                onClick={() => { setShowForm(true); setSubmitted(false); }}
                className="inline-flex items-center gap-2 font-heading font-bold text-sm tracking-widest uppercase text-forest border-b-2 border-forest hover:text-gold hover:border-gold transition-colors duration-200 pb-1"
              >
                Share Your Experience
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="bg-forest rounded-sm max-w-2xl mx-auto overflow-hidden shadow-xl">
              {submitted ? (
                /* ── Success state ── */
                <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
                  <svg className="w-14 h-14 text-gold mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="font-heading text-white font-bold text-2xl uppercase mb-2">
                    Thank You!
                  </h3>
                  <p className="text-white/60 text-sm mb-8 max-w-xs">
                    Your review has been added. We truly appreciate you taking the time to share your experience at Telepolis Village.
                  </p>
                  <button
                    onClick={resetForm}
                    className="font-heading text-xs tracking-widest uppercase text-white/50 hover:text-gold transition-colors border-b border-white/20 hover:border-gold pb-0.5"
                  >
                    Close
                  </button>
                </div>
              ) : (
                /* ── Form ── */
                <>
                  <div className="px-8 pt-8 pb-4 border-b border-white/10 flex items-center justify-between">
                    <div>
                      <h3 className="font-heading text-white font-bold text-xl uppercase tracking-wide">
                        Leave a Review
                      </h3>
                      <p className="text-white/50 text-xs mt-1">
                        Your feedback helps future guests and inspires our team.
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      aria-label="Close"
                      className="text-white/40 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center transition-colors"
                    >
                      ×
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="px-8 py-8 space-y-6">

                    {/* Star rating picker */}
                    <div>
                      <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-2">
                        Your Rating *
                      </label>
                      <StarPicker value={form.rating} onChange={(v) => { setForm((p) => ({ ...p, rating: v })); setErrors((p) => ({ ...p, rating: undefined })); }} />
                      {errors.rating && <p className="text-red-400 text-xs mt-1">{errors.rating}</p>}
                    </div>

                    {/* Anonymous toggle */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={form.anonymous}
                        onClick={() => setForm((p) => ({ ...p, anonymous: !p.anonymous, name: !p.anonymous ? "" : p.name }))}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${form.anonymous ? "bg-gold" : "bg-white/20"}`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${form.anonymous ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                      <span className="text-white/70 text-sm">
                        Post <span className="font-semibold text-white">{form.anonymous ? "anonymously" : "with my name"}</span>
                      </span>
                    </div>

                    {/* Name (hidden when anonymous) */}
                    {!form.anonymous && (
                      <div>
                        <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Jane D."
                          className="w-full bg-transparent border-b border-white/30 focus:border-gold outline-none text-white placeholder-white/30 text-sm py-3 transition-colors"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                    )}

                    {/* Role / visit type (optional) */}
                    <div>
                      <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                        Type of Visit <span className="normal-case opacity-60">(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        placeholder="e.g. Leisure Traveller, Wedding Guest, Business…"
                        className="w-full bg-transparent border-b border-white/30 focus:border-gold outline-none text-white placeholder-white/30 text-sm py-3 transition-colors"
                      />
                    </div>

                    {/* Review text */}
                    <div>
                      <label className="font-heading text-white/50 text-[10px] tracking-widest uppercase block mb-1">
                        Your Review *
                      </label>
                      <textarea
                        name="quote"
                        rows={4}
                        value={form.quote}
                        onChange={handleChange}
                        placeholder="Tell us about your stay, what you loved, or anything that stood out…"
                        className="w-full bg-transparent border-b border-white/30 focus:border-gold outline-none text-white placeholder-white/30 text-sm py-3 transition-colors resize-none"
                      />
                      <div className="flex justify-between mt-1">
                        {errors.quote
                          ? <p className="text-red-400 text-xs">{errors.quote}</p>
                          : <span />}
                        <span className={`text-xs ${form.quote.length < 20 ? "text-white/30" : "text-gold"}`}>
                          {form.quote.length} / 20 min
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold-light text-forest font-heading font-bold tracking-widest uppercase text-sm py-4 transition-colors duration-200"
                    >
                      Submit Review
                    </button>
                  </form>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
