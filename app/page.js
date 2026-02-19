/**
 * Telepolis Village – main page
 *
 * Components are co-located under app/components/ so your team
 * can extract them into their own files / feature folders at any time.
 *
 * Section order:
 *   1. <Header />     – Top bar + sticky navbar + full-screen mobile menu
 *   2. <Hero />       – Full-screen hero with CTA buttons
 *   3. <Welcome />    – About / image collage split-layout
 *   4. <Services />   – 4-card grid on dark green background
 *   5. <EventsCTA />  – Events call-to-action on topo background
 *   6. <Contact />    – Contact header + dark form
 *   7. <Footer />     – Site footer
 */

import Header       from "./components/Header";
import Hero         from "./components/Hero";
import Welcome      from "./components/Welcome";
import Services     from "./components/Services";
import EventsCTA    from "./components/EventsCTA";
import Testimonials from "./components/Testimonials";
import Contact      from "./components/Contact";
import Footer       from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Fixed header sits above everything */}
      <Header />

      <main>
        {/* Hero fills 100vh; padding-top handled by the section itself */}
        <Hero />

        {/* White about section */}
        <Welcome />

        {/* Dark green service cards */}
        <Services />

        {/* Light topo events CTA */}
        <EventsCTA />

        {/* Guest testimonials */}
        <Testimonials />

        {/* Contact header + dark form */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
