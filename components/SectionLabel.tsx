interface Props {
  children: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionLabel({ children, light, center }: Props) {
  return (
    <p className={`text-sm font-semibold tracking-widest uppercase mb-3 ${light ? "text-sky/80" : "text-trust"} ${center ? "text-center" : ""}`}>
      {children}
    </p>
  );
}
