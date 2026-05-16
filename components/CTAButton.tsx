import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white" | "green";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  external,
  className = "",
}: Props) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variants = {
    primary: "bg-trust text-white hover:bg-navy focus:ring-2 focus:ring-trust focus:ring-offset-2",
    outline: "border-2 border-white text-white hover:bg-white hover:text-navy focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy",
    white: "bg-white text-navy hover:bg-sky focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy",
    green: "bg-green text-white hover:bg-navy focus:ring-2 focus:ring-green focus:ring-offset-2",
  };

  const cls = `inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none ${sizes[size]} ${variants[variant]} ${className}`;

  if (external) {
    return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
  }
  return <Link href={href} className={cls}>{children}</Link>;
}
