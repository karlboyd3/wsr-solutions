interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({ icon, title, description, href }: Props) {
  const content = (
    <div className="group bg-white border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-trust hover:shadow-md transition-all h-full">
      <div className="w-12 h-12 bg-sky rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
      {href && (
        <span className="text-trust text-sm font-semibold group-hover:text-navy transition-colors flex items-center gap-1">
          Learn more <span aria-hidden="true">→</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} className="focus:outline-none focus:ring-2 focus:ring-trust focus:ring-offset-2 rounded-xl">
        {content}
      </a>
    );
  }
  return content;
}
