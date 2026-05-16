import SectionLabel from "@/components/SectionLabel";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "Equipment We Service | WSR Solutions",
  description: "WSR Solutions services power wheelchairs, mobility scooters, hospital beds, patient lifts, lift chairs, stair lifts, vehicle lifts, and portable ramps nationwide.",
};

const equipment = [
  {
    icon: "♿",
    title: "Power Wheelchairs",
    description: "In-home repair, battery replacement, and full service for all major power wheelchair makes and models. Medicare and insurance accepted for qualifying repairs.",
    services: ["Battery replacement", "Motor and drive repair", "Controller and joystick service", "Seating system adjustment", "Electronic diagnostics"],
  },
  {
    icon: "🛵",
    title: "Mobility Scooters",
    description: "Service for 3-wheel, 4-wheel, travel, and heavy-duty mobility scooters. We repair batteries, motors, throttles, and electrical systems at your home.",
    services: ["Battery and charging repair", "Motor and transaxle service", "Throttle and brake adjustment", "Electrical diagnostics", "Tiller and control replacement"],
  },
  {
    icon: "🛏",
    title: "Hospital Beds",
    description: "Full-service delivery, setup, adjustment, and repair for home hospital beds. We work with patients, caregivers, and medical equipment suppliers.",
    services: ["White Glove delivery and assembly", "Positioning motor repair", "Side rail installation", "Control system repair", "Equipment removal and disposal"],
  },
  {
    icon: "🏋️",
    title: "Patient Lifts",
    description: "Installation and repair of ceiling lifts, portable lifts, and sit-to-stand patient lifts. Essential equipment for safe patient transfers.",
    services: ["Ceiling track installation", "Floor and portable lift repair", "Sit-to-stand lift service", "Sling and attachment inspection", "Caregiver training"],
  },
  {
    icon: "🪑",
    title: "Lift Chairs",
    description: "Repair and service for lift recliner chairs — motors, remotes, mechanisms, and wiring. In-home service for all major lift chair manufacturers.",
    services: ["Motor replacement", "Remote and hand control service", "Wiring and electrical repair", "Frame and mechanism adjustment", "Full in-home diagnostics"],
  },
  {
    icon: "🚶",
    title: "Stair Lifts",
    description: "Installation, adjustment, and repair of straight and curved stair lifts. We help patients safely access all levels of their home.",
    services: ["New installation", "Track and rail adjustment", "Motor and drive service", "Remote and safety sensor repair", "Full maintenance service"],
  },
  {
    icon: "🔧",
    title: "Vehicle Lifts",
    description: "Service and repair for vehicle lifts and wheelchair tie-down systems. Keeping patients mobile and independent in their vehicles.",
    services: ["Platform and arm lift repair", "Motor and actuator service", "Remote control replacement", "Safety strap and mount inspection", "Full system diagnostics"],
  },
  {
    icon: "📐",
    title: "Portable & Temporary Ramps",
    description: "Delivery, installation, and adjustment of portable and temporary accessibility ramps for homes, vehicles, and facilities.",
    services: ["Ramp delivery and installation", "Threshold and doorway ramps", "Vehicle and van ramp service", "Slope and safety adjustment", "Modular ramp systems"],
  },
];

export default function EquipmentPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-trust pt-16 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-16 lg:py-20">
          <SectionLabel light>What We Service</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Equipment We Service
          </h1>
          <p className="text-sky/80 text-xl max-w-2xl leading-relaxed">
            WSR Solutions services all major categories of home medical mobility equipment — in your home, across all 50 states.
          </p>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 20C480 40 240 0 0 20Z" fill="#FFFFFF" />
        </svg>
      </div>

      <main className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {equipment.map((item) => (
              <section
                key={item.title}
                className="bg-warm-gray border border-border rounded-2xl p-8 hover:border-trust hover:shadow-md transition-all"
                aria-labelledby={`eq-${item.title.replace(/\s+/g, "-").toLowerCase()}`}
              >
                <div className="flex items-start gap-5 mb-5">
                  <div className="w-14 h-14 bg-sky rounded-xl flex items-center justify-center text-3xl flex-shrink-0" aria-hidden="true">
                    {item.icon}
                  </div>
                  <div>
                    <h2 id={`eq-${item.title.replace(/\s+/g, "-").toLowerCase()}`} className="text-xl font-bold text-navy mb-2">
                      {item.title}
                    </h2>
                    <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" role="list">
                  {item.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-charcoal/70">
                      <span className="text-green font-bold flex-shrink-0" aria-hidden="true">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Not listed callout */}
          <div className="mt-12 bg-sky border border-trust/20 rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold text-navy mb-3">Don&apos;t see your equipment?</p>
            <p className="text-muted text-lg mb-6 max-w-xl mx-auto">
              WSR repairs all types of medical equipment including manual wheelchairs, walkers, rollators, and more. Call us or submit a request and we&apos;ll let you know.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:18885843095"
                className="inline-flex items-center justify-center font-semibold text-lg bg-trust text-white px-8 py-4 rounded-lg hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
              >
                Call 1-888-584-3095
              </a>
              <a
                href="https://www.wsrsolutions.com/request-repair/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-semibold text-lg border-2 border-trust text-trust px-8 py-4 rounded-lg hover:bg-trust hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
              >
                Request Service Online
              </a>
            </div>
          </div>
        </div>
      </main>

      <ContactCTA
        title="Ready to get your equipment serviced?"
        subtitle="Our nationwide network of certified technicians is ready to come to you. Submit a request or call to get started."
      />
    </>
  );
}
