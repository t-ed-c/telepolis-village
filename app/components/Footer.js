import SocialIcons from "./SocialIcons";

const MAPS_URL = "https://www.google.com/maps?q=-0.6447,35.3320&z=15";

/* Returns the right href for a footer contact item */
function contactHref(item) {
  if (item.startsWith("+")) return `tel:${item.replace(/\s/g, "")}`;
  if (item.includes("@"))  return `mailto:${item}`;
  if (item.includes("Kenya")) return MAPS_URL;
  return "#";
}

const footerLinks = {
  "Explore": [
    { label: "Home",          href: "#hero" },
    { label: "Accommodations",href: "#services" },
    { label: "Dining",        href: "#services" },
    { label: "Events",        href: "#events" },
    { label: "Nature Trips",  href: "#services" },
  ],
  "Company": [
    { label: "About Us",      href: "#welcome" },
    { label: "Blog",          href: "#contact" },
    { label: "Testimonials",  href: "#testimonials" },
    { label: "FAQ",           href: "#contact" },
    { label: "Privacy Policy",href: "#" },
  ],
  "Contact": [
    "Konoin, Bomet County, Kenya",
    "hello@telepolisvillage.co.ke",
    "+254 717 900 000",
    "+254 738 790 000",
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-white/70 safe-bottom">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <p className="font-heading text-gold text-2xl font-bold tracking-widest uppercase mb-1">
              Telepolis
            </p>
            <p className="font-heading text-white/60 text-sm tracking-[0.3em] uppercase mb-4">
              Village
            </p>
            <p className="text-xs leading-relaxed text-white/50 max-w-xs">
              A charming escape for travellers seeking comfort, nature and authentic Kenyan
              hospitality, in the highlands of Konoin.
            </p>
            <div className="mt-5">
              <SocialIcons
                iconSize={18}
                gap="gap-4"
                baseClass="text-white/40 hover:text-gold transition-colors duration-200"
              />
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="font-heading text-white font-semibold text-xs tracking-widest uppercase mb-4">
                {heading}
              </h4>
              <ul className="space-y-2">
              {items.map((item) => {
                    const isContact = heading === "Contact";
                    const label = isContact ? item : item.label;
                    const href  = isContact ? contactHref(item) : item.href;
                    const external = href.startsWith("http");
                    return (
                      <li key={label}>
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="text-xs text-white/50 hover:text-gold transition-colors duration-200 leading-relaxed block"
                        >
                          {label}
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-wide">
          <p className="text-white/30">
            &copy; {year} Telepolis Village. All rights reserved.
          </p>
          <p className="text-white/20">
            Designed with care in Konoin, Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
}
