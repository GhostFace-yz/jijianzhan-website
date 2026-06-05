interface SectionLabelProps {
  text: string;
  className?: string;
}

export default function SectionLabel({ text, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-[0.35px] text-cool-slate mb-4 ${className}`}
    >
      {text}
    </p>
  );
}
