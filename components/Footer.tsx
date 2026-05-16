import Link from "next/link";

const services = [
  { label: "Power Wheelchair Repair", href: "/services#power-wheelchair" },
  { label: "Mobility Scooter Repair", href: "/services#scooter" },
  { label: "Hospital Bed Service", href: "/services#hospital-bed" },
  { label: "Patient Lift Service", href: "/services#patient-lift" },
  { label: "Lift Chair Repair", href: "/services#lift-chair" },
  { label: "White Glove Delivery", href: "/services#delivery" },
];

const company = [
  { label: "About WSR", href: "https://www.wsrsolutions.com/about/", external: true },
  { label: "Equipment We Service", href: "/equipment" },
  { label: "Brands We Repair", href: "/brands" },
  { label: "Resources", href: "/resources" },
  { label: "Become a Technician", href: "https://www.wsrsolutions.com/become-a-technician/", external: true },
  { label: "Manufacturer/Provider Portal", href: "https://www.wsrsolutions.com/i-am-a-manufacturer-or-provider/", external: true },
];

const resources = [
  { label: "FAQs", href: "/resources#faq" },
  { label: "Owner's Manuals", href: "https://www.wsrsolutions.com/mobility-equipment-owners-manuals/", external: true },
  { label: "Mobility Messages Blog", href: "https://www.wsrsolutions.com/mobility-messages/", external: true },
  { label: "Request Repair", href: "https://www.wsrsolutions.com/request-repair/", external: true },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-bold text-xl text-white mb-1">WSR Solutions</p>
            <p className="text-sky/60 text-xs tracking-wide mb-4">Medical Mobility Experts</p>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Nationwide in-home repair, delivery, and installation for medical mobility equipment. Serving all 50 states since 2010.
            </p>
            <div className="space-y-2">
              <a
                href="tel:18885843095"
                className="flex items-center gap-2 text-sky font-bold text-lg hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
                aria-label="Call 1-888-584-3095"
              >
                1-888-584-3095
              </a>
              <p className="text-white/40 text-xs">Mon–Fri, 9AM–5PM EST</p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.facebook.com/medicalmobilityexperts/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WSR Solutions on Facebook"
                className="text-white/50 hover:text-sky transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="font-semibold text-xs text-sky/70 tracking-widest uppercase mb-4">Services</p>
            <ul className="space-y-2">
              {services.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-white/60 text-sm hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-semibold text-xs text-sky/70 tracking-widest uppercase mb-4">Company</p>
            <ul className="space-y-2">
              {company.map(({ label, href, external }) => (
                <li key={href}>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 text-sm hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="text-white/60 text-sm hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded">
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="font-semibold text-xs text-sky/70 tracking-widest uppercase mb-4">Resources</p>
            <ul className="space-y-2">
              {resources.map(({ label, href, external }) => (
                <li key={href}>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 text-sm hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="text-white/60 text-sm hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded">
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
              <p className="text-white/50 text-xs leading-relaxed">
                <span className="font-semibold text-white/70">Corporate Office:</span><br />
                15000 Washington St, Suite 204<br />
                Haymarket, VA 20169
              </p>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="border-t border-white/10 pt-8 mb-6">
          <div className="flex flex-wrap items-center gap-6 justify-center sm:justify-start">
            {[
              "Woman Owned Small Business (WOSB)",
              "SBA Certified EDWOSB",
              "HIPAA Compliant",
              "150,000+ Repairs Since 2010",
              "30-Day Labor Guarantee",
            ].map((badge) => (
              <span key={badge} className="text-white/40 text-xs border border-white/15 px-3 py-1 rounded">
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} WSR Solutions LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://www.wsrsolutions.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/60 transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
            >
              Terms
            </a>
            <a
              href="https://www.wsrsolutions.com/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/60 transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.wsrsolutions.com/return-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/60 transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
            >
              Return Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
