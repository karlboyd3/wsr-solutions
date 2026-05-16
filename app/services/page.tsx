import SectionLabel from "@/components/SectionLabel";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "Services | WSR Solutions",
  description: "In-home repair, delivery, installation, and service for power wheelchairs, mobility scooters, hospital beds, patient lifts, and lift chairs across all 50 states.",
};

const services = [
  {
    id: "power-wheelchair",
    icon: "♿",
    title: "Power Wheelchair Repair",
    description: "WSR provides comprehensive in-home repair for all major power wheelchair brands. Our certified technicians diagnose and repair motors, controllers, joysticks, batteries, seating systems, and more — right in your home.",
    details: [
      "Battery replacement and testing",
      "Motor and drive system repair",
      "Joystick and controller replacement",
      "Seating and positioning systems",
      "Tilt and recline mechanism repair",
      "Electronic diagnostics",
    ],
    coverage: "Medicare, private insurance, and private pay accepted.",
  },
  {
    id: "scooter",
    icon: "🛵",
    title: "Mobility Scooter Repair",
    description: "We service all styles of mobility scooters — 3-wheel, 4-wheel, travel, and heavy-duty models. Whether it's a battery issue, motor problem, or electrical fault, our technicians come to you.",
    details: [
      "Battery replacement and charging system repair",
      "Motor and transaxle repair",
      "Tiller and throttle service",
      "Brake adjustment and repair",
      "Seat and basket repairs",
      "Full electrical diagnostics",
    ],
    coverage: "Medicare and most private insurance plans accepted.",
  },
  {
    id: "hospital-bed",
    icon: "🛏",
    title: "Hospital Bed Service",
    description: "From initial delivery and setup to ongoing adjustments and repairs, WSR handles the full lifecycle of home hospital beds. We work with patients, caregivers, and medical suppliers to ensure safe, reliable service.",
    details: [
      "White Glove delivery and setup",
      "Motor and positioning system repair",
      "Side rail installation and adjustment",
      "Mattress and surface changes",
      "Electrical and control system repair",
      "Removal and disposal coordination",
    ],
    coverage: "Covered through medical suppliers and private pay.",
  },
  {
    id: "patient-lift",
    icon: "🏋️",
    title: "Patient Lift Service",
    description: "Patient lifts are essential safety equipment for caregivers and patients. WSR installs, repairs, and services ceiling lifts, portable floor lifts, and sit-to-stand lifts with full manufacturer support.",
    details: [
      "Ceiling lift track and motor installation",
      "Portable and floor lift repair",
      "Sit-to-stand lift service",
      "Sling and attachment inspection",
      "Weight capacity testing and certification",
      "Training for patients and caregivers",
    ],
    coverage: "Insurance and private pay accepted. Contact us for coverage details.",
  },
  {
    id: "lift-chair",
    icon: "🪑",
    title: "Lift Chair Repair",
    description: "Lift chairs help patients stand safely and comfortably. WSR repairs lift mechanisms, motors, remotes, and wiring for all major brands — in your home, on your schedule.",
    details: [
      "Lift motor repair and replacement",
      "Remote and hand control replacement",
      "Wiring and electrical repair",
      "Frame and mechanism adjustment",
      "Fabric and cushion repair",
      "Full in-home service",
    ],
    coverage: "Private pay. Some insurance plans may apply — contact us.",
  },
  {
    id: "delivery",
    icon: "🚚",
    title: "White Glove Delivery",
    description: "WSR provides full White Glove delivery services for manufacturers, medical suppliers, and DME providers. We handle the entire last-mile experience — delivery, setup, patient training, and packaging removal.",
    details: [
      "Scheduled in-home delivery",
      "Unpacking and full assembly",
      "Installation and configuration",
      "Patient and caregiver training",
      "Old equipment packaging removal",
      "Post-delivery follow-up coordination",
    ],
    coverage: "Available for manufacturers, medical suppliers, and DME providers nationwide.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-trust pt-16 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-16 lg:py-20">
          <SectionLabel light>What We Do</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Our Services
          </h1>
          <p className="text-sky/80 text-xl max-w-2xl leading-relaxed">
            Certified in-home repair, delivery, and installation for all types of home medical mobility equipment. Serving patients across all 50 states.
          </p>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 20C480 40 240 0 0 20Z" fill="#F5F5F2" />
        </svg>
      </div>

      <main className="bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {services.map((service) => (
            <section
              key={service.id}
              id={service.id}
              className="bg-white rounded-2xl border border-border overflow-hidden"
              aria-labelledby={`${service.id}-heading`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Icon + title */}
                <div className="bg-sky p-8 flex flex-col justify-center">
                  <div className="text-5xl mb-4" aria-hidden="true">{service.icon}</div>
                  <h2 id={`${service.id}-heading`} className="text-2xl font-bold text-navy mb-2">
                    {service.title}
                  </h2>
                  <p className="text-trust text-sm font-medium leading-relaxed">{service.coverage}</p>
                </div>
                {/* Description + details */}
                <div className="p-8 lg:col-span-2">
                  <p className="text-charcoal/80 text-lg leading-relaxed mb-6">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6" role="list" aria-label={`${service.title} includes`}>
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm text-charcoal/70">
                        <span className="text-green font-bold mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://www.wsrsolutions.com/request-repair/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-semibold text-sm bg-trust text-white px-6 py-3 rounded-lg hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
                  >
                    Request This Service
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      <ContactCTA
        title="Have questions about a service?"
        subtitle="Call us to discuss your equipment and we'll match you with the right service. Our team handles insurance coordination and scheduling."
      />
    </>
  );
}
