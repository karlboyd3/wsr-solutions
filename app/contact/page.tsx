import SectionLabel from "@/components/SectionLabel";

export const metadata = {
  title: "Contact | WSR Solutions",
  description: "Contact WSR Solutions for in-home medical mobility equipment repair, service, and delivery. Call 1-888-584-3095 or submit a request online.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-trust pt-16 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-16 lg:py-20">
          <SectionLabel light>Get in Touch</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Contact WSR Solutions
          </h1>
          <p className="text-sky/80 text-xl max-w-2xl leading-relaxed">
            We&apos;re here to help. Call us, submit a service request, or send us a message and our team will get back to you.
          </p>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 20C480 40 240 0 0 20Z" fill="#F5F5F2" />
        </svg>
      </div>

      <main className="bg-warm-gray py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <SectionLabel>Reach Us</SectionLabel>
              <h2 className="text-2xl font-bold text-navy mb-6">Direct Contact</h2>
            </div>

            {/* Phone — primary */}
            <a
              href="tel:18885843095"
              className="flex items-start gap-4 bg-trust text-white rounded-xl p-6 hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2 group"
              aria-label="Call WSR Solutions at 1-888-584-3095"
            >
              <div className="w-11 h-11 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium mb-0.5">Call Us (Fastest Response)</p>
                <p className="text-white font-bold text-2xl">1-888-584-3095</p>
                <p className="text-white/60 text-sm mt-1">Mon–Fri, 9AM–5PM EST</p>
              </div>
            </a>

            {/* Fax */}
            <div className="flex items-start gap-4 bg-white border border-border rounded-xl p-5">
              <div className="w-10 h-10 bg-sky rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
                </svg>
              </div>
              <div>
                <p className="text-muted text-sm font-medium mb-0.5">Fax</p>
                <p className="text-navy font-semibold">1-877-644-7937</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 bg-white border border-border rounded-xl p-5">
              <div className="w-10 h-10 bg-sky rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-muted text-sm font-medium mb-0.5">Corporate Office</p>
                <address className="text-navy text-sm not-italic font-semibold leading-relaxed">
                  15000 Washington Street, Suite 204<br />
                  Haymarket, VA 20169
                </address>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-sky border border-trust/20 rounded-xl p-5">
              <p className="text-navy font-bold text-sm mb-3">Office Hours</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/70">Monday – Friday</span>
                  <span className="text-navy font-semibold">9AM – 5PM EST</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/70">Saturday – Sunday</span>
                  <span className="text-muted">Closed</span>
                </div>
              </div>
            </div>

            {/* Quick action links */}
            <div className="bg-white border border-border rounded-xl p-5 space-y-3">
              <p className="text-navy font-bold text-sm">Quick Actions</p>
              <a
                href="https://www.wsrsolutions.com/request-repair/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-trust font-semibold hover:text-navy transition-colors focus:outline-none focus:ring-1 focus:ring-trust rounded"
              >
                Submit a Repair Request <span aria-hidden="true">→</span>
              </a>
              <div className="border-t border-border" />
              <a
                href="#customer-login"
                className="flex items-center justify-between text-sm text-trust font-semibold hover:text-navy transition-colors focus:outline-none focus:ring-1 focus:ring-trust rounded"
              >
                Customer Login <span aria-hidden="true">→</span>
              </a>
              <div className="border-t border-border" />
              <a
                href="#technician-login"
                className="flex items-center justify-between text-sm text-trust font-semibold hover:text-navy transition-colors focus:outline-none focus:ring-1 focus:ring-trust rounded"
              >
                Technician Login <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <SectionLabel>Send a Message</SectionLabel>
              <h2 className="text-2xl font-bold text-navy">Tell us about your needs</h2>
            </div>

            <div className="bg-white border border-border rounded-2xl p-8">
              <form aria-label="Contact form (demo — not connected to backend)" className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2">
                      Full Name <span className="text-trust" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your full name"
                      className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="(888) 000-0000"
                      className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
                    Email Address <span className="text-trust" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-type" className="block text-sm font-semibold text-charcoal mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry-type"
                    name="inquiryType"
                    className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors"
                  >
                    <option value="">Select inquiry type</option>
                    <option value="repair">Equipment Repair</option>
                    <option value="delivery">Delivery & Installation</option>
                    <option value="billing">Billing & Insurance</option>
                    <option value="technician">Become a Technician</option>
                    <option value="partner">Manufacturer / Provider Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="equipment" className="block text-sm font-semibold text-charcoal mb-2">
                    Equipment Type
                  </label>
                  <input
                    id="equipment"
                    type="text"
                    name="equipment"
                    placeholder="e.g., Power Wheelchair, Mobility Scooter, Hospital Bed..."
                    className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your equipment, the issue, your location, and any other details that will help us assist you..."
                    className="w-full border border-border rounded-lg px-4 py-3 text-charcoal text-base placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-trust focus:border-trust transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center font-semibold text-base bg-trust text-white px-8 py-3.5 rounded-lg hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
                  >
                    Send Message
                  </button>
                  <p className="text-muted text-xs leading-relaxed">
                    For fastest service, call <a href="tel:18885843095" className="text-trust font-semibold hover:text-navy underline">1-888-584-3095</a>.<br className="hidden sm:block" />
                    Form is for demo — not connected to backend.
                  </p>
                </div>
              </form>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
