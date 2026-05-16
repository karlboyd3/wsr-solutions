const steps = [
  {
    number: "01",
    title: "Choose Your Service",
    description: "Select the type of repair, delivery, or installation you need. Not sure? Call us and we'll help.",
  },
  {
    number: "02",
    title: "Submit or Call In",
    description: "Complete a repair request online or call 1-888-584-3095. We're available Monday–Friday, 9AM–5PM EST.",
  },
  {
    number: "03",
    title: "WSR Schedules Support",
    description: "We coordinate with your insurance, physician, and schedule a technician visit at your convenience.",
  },
  {
    number: "04",
    title: "Service Completed",
    description: "A licensed, certified technician comes to you and completes the service — in your home, on your schedule.",
  },
];

export default function HowItWorks() {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" aria-label="How it works">
      {steps.map((step, i) => (
        <li key={step.number} className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="font-bold text-4xl text-trust/30 leading-none" aria-hidden="true">
              {step.number}
            </span>
            {i < steps.length - 1 && (
              <div className="hidden lg:block flex-1 h-px bg-border" aria-hidden="true" />
            )}
          </div>
          <div>
            <h3 className="font-bold text-navy text-lg mb-2">{step.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
