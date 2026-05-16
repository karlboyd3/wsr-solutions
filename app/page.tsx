import SectionLabel from "@/components/SectionLabel";
import CTAButton from "@/components/CTAButton";
import QuickActionCard from "@/components/QuickActionCard";
import ServiceCard from "@/components/ServiceCard";
import EquipmentCard from "@/components/EquipmentCard";
import BrandGrid from "@/components/BrandGrid";
import HowItWorks from "@/components/HowItWorks";
import ContactCTA from "@/components/ContactCTA";

const services = [
  {
    icon: "♿",
    title: "Power Wheelchair Repair",
    description: "In-home diagnostics, parts replacement, and full repair service for all major power wheelchair brands. Medicare and insurance accepted.",
    href: "/services#power-wheelchair",
  },
  {
    icon: "🛵",
    title: "Mobility Scooter Repair",
    description: "Battery replacement, motor repair, joystick and controller service — all done at your home by a certified technician.",
    href: "/services#scooter",
  },
  {
    icon: "🛏",
    title: "Hospital Bed Service",
    description: "Delivery, setup, adjustment, and repair of home hospital beds. We handle positioning motors, rail systems, and more.",
    href: "/services#hospital-bed",
  },
  {
    icon: "🏋️",
    title: "Patient Lift Service",
    description: "Ceiling lifts, portable lifts, and sit-to-stand lift repair and installation. Keeping caregivers and patients safe.",
    href: "/services#patient-lift",
  },
  {
    icon: "🪑",
    title: "Lift Chair Repair",
    description: "Motor, remote, and mechanism repair for lift chairs and reclining chairs across all major manufacturers.",
    href: "/services#lift-chair",
  },
  {
    icon: "🚚",
    title: "White Glove Delivery",
    description: "Full delivery, unpacking, assembly, installation, patient training, and packaging removal. We do the whole job.",
    href: "/services#delivery",
  },
];

const equipment = [
  { icon: "♿", title: "Power Wheelchairs" },
  { icon: "🛵", title: "Mobility Scooters" },
  { icon: "🛏", title: "Hospital Beds" },
  { icon: "🏋️", title: "Patient Lifts" },
  { icon: "🪑", title: "Lift Chairs" },
  { icon: "🚶", title: "Stair Lifts" },
  { icon: "🔧", title: "Vehicle Lifts" },
  { icon: "📐", title: "Portable & Temporary Ramps" },
];

const trustStats = [
  { number: "150,000+", label: "Repairs & Installations" },
  { number: "Since 2010", label: "Serving Patients Nationwide" },
  { number: "50 States", label: "Full National Coverage" },
  { number: "30-Day", label: "Labor Guarantee" },
  { number: "100%", label: "Licensed & Certified Technicians" },
  { number: "HIPAA", label: "Compliant & Secure" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-trust py-20 lg:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="hero-heading">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionLabel light>Nationwide Medical Equipment Service</SectionLabel>
            <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Nationwide In-Home Mobility Equipment Repair
            </h1>
            <p className="text-sky/80 text-xl leading-relaxed mb-8 max-w-xl">
              Repair, service, delivery, and installation for power wheelchairs, mobility scooters, hospital beds, patient lifts, and lift chairs — in your home, across all 50 states.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://www.wsrsolutions.com/request-repair/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-semibold text-lg bg-white text-navy px-8 py-4 rounded-lg hover:bg-sky transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy"
              >
                Request Repair
              </a>
              <a
                href="tel:18885843095"
                className="inline-flex items-center justify-center font-semibold text-lg border-2 border-white/60 text-white px-8 py-4 rounded-lg hover:border-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy"
                aria-label="Call us at 1-888-584-3095"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call 1-888-584-3095
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              {["All 50 States", "Medicare Accepted", "HIPAA Compliant", "Licensed Technicians"].map((badge) => (
                <span key={badge} className="bg-white/10 text-sky/90 text-sm font-medium px-3 py-1.5 rounded-full">
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-8">
            <p className="text-sky/70 text-sm font-semibold tracking-widest uppercase mb-6">Why Choose WSR?</p>
            <ul className="space-y-5" role="list">
              {[
                { icon: "🏠", title: "In-Home Service", desc: "We come to you — no transport needed. Service in the comfort of your home." },
                { icon: "🌎", title: "Nationwide Coverage", desc: "Technicians positioned across all 50 states. Wherever you are, we're there." },
                { icon: "💳", title: "Insurance & Medicare", desc: "We accept Medicare, private insurance, workers' comp, and private pay." },
                { icon: "🏅", title: "Certified Since 2010", desc: "Woman-owned, SBA certified, HIPAA compliant. 150,000+ jobs completed." },
              ].map(({ icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">{icon}</span>
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-sky py-10 px-4 sm:px-6 lg:px-8 border-b border-border" aria-labelledby="quick-actions-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="quick-actions-heading" className="sr-only">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard
              icon={<span aria-hidden="true">👤</span>}
              title="Customer Login"
              description="Access your account and service history"
              href="#customer-login"
            />
            <QuickActionCard
              icon={<span aria-hidden="true">🔧</span>}
              title="Technician Login"
              description="Log in to your technician portal"
              href="#technician-login"
            />
            <QuickActionCard
              icon={<span aria-hidden="true">🔍</span>}
              title="Model ID Lookup"
              description="Find manuals and specs for your equipment"
              href="https://www.wsrsolutions.com/mobility-equipment-owners-manuals/"
              external
            />
            <QuickActionCard
              icon={<span aria-hidden="true">🛠</span>}
              title="Request Repair"
              description="Submit a service request online"
              href="https://www.wsrsolutions.com/request-repair/"
              external
              highlight
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-warm-gray py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel center>What We Do</SectionLabel>
            <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Our Services
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              From a simple battery swap to a full delivery and setup — our certified technicians handle all types of mobility equipment service in your home.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
          <div className="text-center mt-10">
            <CTAButton href="/services" variant="primary" size="lg">
              View All Services
            </CTAButton>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel center>Simple Process</SectionLabel>
            <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              How It Works
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Getting your equipment repaired or delivered is straightforward. Here&apos;s what to expect.
            </p>
          </div>
          <HowItWorks />
          <div className="mt-12 text-center">
            <a
              href="https://www.wsrsolutions.com/request-repair/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-semibold text-lg bg-trust text-white px-8 py-4 rounded-lg hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
            >
              Start Your Request
            </a>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-navy py-16 px-4 sm:px-6 lg:px-8" aria-label="WSR Solutions by the numbers">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {trustStats.map(({ number, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{number}</p>
                <p className="text-sky/70 text-sm leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="bg-warm-gray py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="equipment-heading">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <SectionLabel>What We Service</SectionLabel>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 id="equipment-heading" className="text-3xl sm:text-4xl font-bold text-navy">
                Equipment We Service
              </h2>
              <CTAButton href="/equipment" variant="primary">
                All Equipment
              </CTAButton>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {equipment.map((e) => (
              <EquipmentCard key={e.title} {...e} href="/equipment" />
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="brands-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <SectionLabel center>Manufacturers</SectionLabel>
            <h2 id="brands-heading" className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Brands We Repair
            </h2>
            <p className="text-muted max-w-xl mx-auto text-lg">
              We service all major medical mobility manufacturers. Don&apos;t see yours?{" "}
              <a href="/contact" className="text-trust underline hover:text-navy focus:outline-none focus:ring-1 focus:ring-trust rounded">
                Contact us
              </a>{" "}
              — we likely service it.
            </p>
          </div>
          <BrandGrid />
          <div className="text-center mt-10">
            <CTAButton href="/brands" variant="primary">
              View All Brands
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="bg-sky py-16 px-4 sm:px-6 lg:px-8" aria-labelledby="insurance-heading">
        <div className="max-w-5xl mx-auto text-center">
          <SectionLabel center>Coverage & Payment</SectionLabel>
          <h2 id="insurance-heading" className="text-3xl font-bold text-navy mb-4">
            We Work With Your Insurance
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            WSR Solutions accepts Medicare assignment, private insurance plans, workers&apos; compensation, and private pay. Medicare may cover up to 80% of qualifying repairs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Medicare", "Private Insurance", "Workers' Compensation", "Credit Cards", "Cash"].map((method) => (
              <span key={method} className="bg-white border border-border text-navy font-semibold px-5 py-2.5 rounded-full text-sm shadow-sm">
                {method}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        title="Ready to schedule your service?"
        subtitle="Call us or submit a request online. Our team coordinates everything — insurance, scheduling, and technician dispatch."
      />
    </>
  );
}
