import SectionLabel from "@/components/SectionLabel";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "Resources | WSR Solutions",
  description: "FAQs, owner's manuals, maintenance tips, and helpful resources for medical mobility equipment owners and caregivers.",
};

const faqs = [
  {
    question: "How do I know if I qualify for a power wheelchair or scooter repair?",
    answer: "Your power wheelchair or scooter must be at least one year old from the date it was issued to you to qualify for Medicare-covered repairs. Contact us and we'll verify your eligibility.",
  },
  {
    question: "How is repair paid for?",
    answer: "WSR Solutions accepts Medicare assignment, certain private insurance plans, and workers' compensation programs. We also accept credit cards and cash for non-covered services.",
  },
  {
    question: "How much does Medicare cover?",
    answer: "Medicare may pay up to 80% of your power wheelchair or scooter repair. If you have a private secondary insurance plan, it may pay up to the remaining 100%.",
  },
  {
    question: "Does insurance cover replacement batteries?",
    answer: "Private insurance and/or Medicare will typically issue new batteries for power wheelchairs and scooters once per year, depending on your coverage.",
  },
  {
    question: "Will my HMO plan cover repairs?",
    answer: "WSR Solutions does not contract with Medicare HMO providers. If you have an HMO plan, contact your provider to find in-network service options.",
  },
  {
    question: "Can I get repairs if my chair was purchased through Medicaid?",
    answer: "Unfortunately, WSR only services Medicare-purchased equipment under insurance billing. However, private pay service may still be available. Call us to discuss your options.",
  },
  {
    question: "Is a doctor's authorization required for repairs?",
    answer: "Yes, for Medicare and insurance billing, repairs require documented medical necessity with written prescriptions from your physician. WSR will help coordinate this process.",
  },
  {
    question: "How long do repairs take?",
    answer: "Repair timeframes vary based on parts availability, physician cooperation, and scheduling. Our team will keep you informed throughout the process.",
  },
  {
    question: "Can warranty repairs be done on newer equipment?",
    answer: "Yes. The manufacturer or medical supplier must submit a formal work order directly to WSR. Contact us or have your supplier reach out to arrange warranty service.",
  },
  {
    question: "How long do batteries last?",
    answer: "Batteries generally last a minimum of one year and up to two years, depending on how frequently the equipment is used and how well it is maintained.",
  },
  {
    question: "How do I maintain battery life?",
    answer: "Charge your equipment according to the owner's manual. Avoid extension cords or surge protectors. Charge batteries 4–6 hours before daily use. Don't let equipment sit unused for extended periods.",
  },
  {
    question: "Does WSR repair other types of medical equipment?",
    answer: "Yes. WSR repairs all types of medical equipment including manual wheelchairs, walkers, rollators, patient lifts, hospital beds, and more. Call us to discuss your specific equipment.",
  },
];

const resources = [
  {
    icon: "📖",
    title: "Owner's Manuals",
    description: "Find owner's manuals and documentation for your mobility equipment by model and manufacturer.",
    href: "https://www.wsrsolutions.com/mobility-equipment-owners-manuals/",
    label: "Search Manuals",
    external: true,
  },
  {
    icon: "📰",
    title: "Mobility Messages Blog",
    description: "Articles, tips, and news about mobility equipment care, maintenance, and the latest industry updates.",
    href: "https://www.wsrsolutions.com/mobility-messages/",
    label: "Read Articles",
    external: true,
  },
  {
    icon: "🔧",
    title: "Become a Technician",
    description: "Interested in joining the WSR technician network? Learn about requirements and how to apply.",
    href: "https://www.wsrsolutions.com/become-a-technician/",
    label: "Learn More",
    external: true,
  },
  {
    icon: "🏭",
    title: "Manufacturer & Provider Portal",
    description: "Are you a manufacturer or DME provider? Learn how WSR can handle your delivery, installation, and repair logistics.",
    href: "https://www.wsrsolutions.com/i-am-a-manufacturer-or-provider/",
    label: "Partner With Us",
    external: true,
  },
];

export default function ResourcesPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-trust pt-16 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-16 lg:py-20">
          <SectionLabel light>Help & Information</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Resources
          </h1>
          <p className="text-sky/80 text-xl max-w-2xl leading-relaxed">
            Answers to common questions, equipment manuals, and helpful information for patients, caregivers, and partners.
          </p>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 20C480 40 240 0 0 20Z" fill="#FFFFFF" />
        </svg>
      </div>

      <main className="bg-white">

        {/* Quick resource links */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border" aria-labelledby="resources-heading">
          <div className="max-w-7xl mx-auto">
            <SectionLabel>Quick Links</SectionLabel>
            <h2 id="resources-heading" className="text-3xl font-bold text-navy mb-8">Helpful Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {resources.map((r) => (
                <a
                  key={r.title}
                  href={r.href}
                  target={r.external ? "_blank" : undefined}
                  rel={r.external ? "noopener noreferrer" : undefined}
                  className="group bg-warm-gray border border-border rounded-xl p-6 flex flex-col gap-3 hover:border-trust hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2"
                >
                  <div className="w-12 h-12 bg-sky rounded-lg flex items-center justify-center text-2xl" aria-hidden="true">
                    {r.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-base mb-1">{r.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{r.description}</p>
                  </div>
                  <span className="text-trust text-sm font-semibold group-hover:text-navy transition-colors flex items-center gap-1 mt-auto">
                    {r.label} <span aria-hidden="true">→</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-warm-gray" id="faq" aria-labelledby="faq-heading">
          <div className="max-w-4xl mx-auto">
            <SectionLabel>Common Questions</SectionLabel>
            <h2 id="faq-heading" className="text-3xl font-bold text-navy mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-white border border-border rounded-xl p-6">
                  <h3 className="font-bold text-navy text-base mb-3">{faq.question}</h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
            <p className="text-muted text-sm mt-8 text-center">
              Have a question not answered here?{" "}
              <a href="tel:18885843095" className="text-trust font-semibold hover:text-navy underline focus:outline-none focus:ring-1 focus:ring-trust rounded">
                Call us at 1-888-584-3095
              </a>{" "}
              or{" "}
              <a href="/contact" className="text-trust font-semibold hover:text-navy underline focus:outline-none focus:ring-1 focus:ring-trust rounded">
                contact us online
              </a>.
            </p>
          </div>
        </section>

      </main>

      <ContactCTA
        title="Still have questions?"
        subtitle="Our team is available Monday through Friday, 9AM to 5PM EST to answer any questions and help you get the right service."
      />
    </>
  );
}
