import CTAButton from "./CTAButton";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  showPhone?: boolean;
}

export default function ContactCTA({
  eyebrow = "Get Started Today",
  title,
  subtitle,
  showPhone = true,
}: Props) {
  return (
    <section className="bg-navy py-16 px-4 sm:px-6 lg:px-8 text-center" aria-labelledby="cta-heading">
      <div className="max-w-2xl mx-auto">
        {eyebrow && (
          <p className="text-sky/70 text-sm font-semibold tracking-widest uppercase mb-3">{eyebrow}</p>
        )}
        <h2 id="cta-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sky/80 text-lg leading-relaxed mb-8">{subtitle}</p>
        )}
        {showPhone && (
          <a
            href="tel:18885843095"
            className="block text-3xl sm:text-4xl font-bold text-white hover:text-sky transition-colors mb-8 focus:outline-none focus:ring-2 focus:ring-sky focus:ring-offset-2 focus:ring-offset-navy rounded"
          >
            1-888-584-3095
          </a>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <CTAButton href="https://www.wsrsolutions.com/request-repair/" variant="white" size="lg" external>
            Request Repair
          </CTAButton>
          <CTAButton href="/contact" variant="outline" size="lg">
            Contact Us
          </CTAButton>
        </div>
        <p className="text-sky/50 text-sm mt-6">Monday–Friday, 9AM–5PM EST &middot; All 50 States</p>
      </div>
    </section>
  );
}
