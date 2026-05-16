interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
}

export default function QuickActionCard({ icon, title, description, href, external, highlight }: Props) {
  const linkProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...linkProps}
      className={`group flex flex-col items-center text-center gap-3 p-6 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2 ${
        highlight
          ? "bg-trust border-trust text-white hover:bg-navy hover:border-navy"
          : "bg-white border-border hover:border-trust hover:shadow-md text-charcoal"
      }`}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
        highlight ? "bg-white/20" : "bg-sky"
      }`}>
        {icon}
      </div>
      <div>
        <p className={`font-bold text-base leading-tight mb-1 ${highlight ? "text-white" : "text-navy"}`}>
          {title}
        </p>
        <p className={`text-sm leading-snug ${highlight ? "text-white/80" : "text-muted"}`}>
          {description}
        </p>
      </div>
      <span className={`text-sm font-semibold flex items-center gap-1 mt-auto ${highlight ? "text-white" : "text-trust group-hover:text-navy"}`}>
        Go <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
