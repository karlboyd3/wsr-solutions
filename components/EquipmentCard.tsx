interface Props {
  icon: string;
  title: string;
  href?: string;
}

export default function EquipmentCard({ icon, title, href }: Props) {
  const content = (
    <div className="group flex items-center gap-4 bg-white border border-border rounded-xl p-5 hover:border-trust hover:shadow-sm transition-all">
      <div className="w-12 h-12 bg-sky rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
        {icon}
      </div>
      <span className="font-semibold text-navy text-base group-hover:text-trust transition-colors">
        {title}
      </span>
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
