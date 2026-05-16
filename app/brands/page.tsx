import SectionLabel from "@/components/SectionLabel";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "Brands We Repair | WSR Solutions",
  description: "WSR Solutions repairs Pride Mobility, Invacare, Drive Medical, Golden Technologies, Joerns, and all major medical mobility equipment brands nationwide.",
};

const brands = [
  {
    name: "Pride Mobility",
    description: "Power wheelchairs, scooters, lift chairs, and more. One of the most widely used brands in home medical equipment.",
    equipment: ["Power Wheelchairs", "Mobility Scooters", "Lift Chairs"],
  },
  {
    name: "Invacare",
    description: "A leading global manufacturer of home medical equipment including power wheelchairs, hospital beds, and patient lifts.",
    equipment: ["Power Wheelchairs", "Hospital Beds", "Patient Lifts"],
  },
  {
    name: "Drive Medical",
    description: "Comprehensive range of medical mobility and home care products including scooters, wheelchairs, and rollators.",
    equipment: ["Power Wheelchairs", "Mobility Scooters", "Hospital Beds"],
  },
  {
    name: "Golden Technologies",
    description: "Specialty manufacturer known for high-quality lift chairs and mobility scooters designed for comfort and reliability.",
    equipment: ["Lift Chairs", "Mobility Scooters"],
  },
  {
    name: "Joerns",
    description: "Healthcare-focused manufacturer specializing in patient handling, beds, and clinical support surfaces.",
    equipment: ["Hospital Beds", "Patient Lifts"],
  },
  {
    name: "Merits",
    description: "Taiwanese manufacturer offering a broad lineup of power wheelchairs and mobility scooters at accessible price points.",
    equipment: ["Power Wheelchairs", "Mobility Scooters"],
  },
  {
    name: "ShopRider",
    description: "Reliable scooter and power wheelchair manufacturer known for durable, user-friendly designs.",
    equipment: ["Mobility Scooters", "Power Wheelchairs"],
  },
  {
    name: "Afikim",
    description: "Premium outdoor mobility scooter manufacturer known for rugged, high-performance models.",
    equipment: ["Mobility Scooters"],
  },
  {
    name: "Transformer",
    description: "Innovative manufacturer producing folding, auto-fold, and travel-friendly mobility scooters.",
    equipment: ["Mobility Scooters"],
  },
  {
    name: "Triaxe",
    description: "Specialty scooter brand focused on lightweight, foldable designs for active users.",
    equipment: ["Mobility Scooters"],
  },
  {
    name: "Tzora",
    description: "Compact, foldable mobility scooter manufacturer popular with travelers and active users.",
    equipment: ["Mobility Scooters"],
  },
  {
    name: "E-Mobility",
    description: "Electric mobility equipment brand offering scooters and power-assisted mobility solutions.",
    equipment: ["Mobility Scooters", "Power Wheelchairs"],
  },
];

export default function BrandsPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-trust pt-16 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-16 lg:py-20">
          <SectionLabel light>Manufacturers</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Brands We Repair
          </h1>
          <p className="text-sky/80 text-xl max-w-2xl leading-relaxed">
            WSR Solutions is authorized to repair all major home medical mobility equipment brands. Our certified technicians are trained across the full spectrum of manufacturers.
          </p>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 20C480 40 240 0 0 20Z" fill="#F5F5F2" />
        </svg>
      </div>

      <main className="bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="bg-white border border-border rounded-xl p-6 hover:border-trust hover:shadow-md transition-all"
              >
                <h2 className="text-lg font-bold text-navy mb-2">{brand.name}</h2>
                <p className="text-muted text-sm leading-relaxed mb-4">{brand.description}</p>
                <div className="flex flex-wrap gap-2">
                  {brand.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="bg-sky text-trust text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Not listed */}
          <div className="mt-12 bg-white border-2 border-trust/30 rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold text-navy mb-3">Don&apos;t see your brand?</p>
            <p className="text-muted text-lg mb-6 max-w-xl mx-auto leading-relaxed">
              We service far more than what&apos;s listed here. If your equipment manufacturer isn&apos;t shown, contact us — our technicians are trained on a wide range of brands and models.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:18885843095"
                className="inline-flex items-center justify-center font-semibold text-lg bg-trust text-white px-8 py-4 rounded-lg hover:bg-navy transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
              >
                Call 1-888-584-3095
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center font-semibold text-lg border-2 border-trust text-trust px-8 py-4 rounded-lg hover:bg-trust hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </main>

      <ContactCTA
        title="Need service on your equipment?"
        subtitle="Our technicians are trained on all major brands. Submit a request and we'll match you with the right technician in your area."
      />
    </>
  );
}
