interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${className}`}>
      <h2 className="text-3xl sm:text-4xl text-green-dark">{title}</h2>
      <div className="mt-3 h-1 w-16 bg-green rounded-full" />
      {subtitle && (
        <p className="mt-4 text-lg text-foreground/70 font-body">{subtitle}</p>
      )}
    </div>
  );
}
