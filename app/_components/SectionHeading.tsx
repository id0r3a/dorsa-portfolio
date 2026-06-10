import AnimatedSection from "./AnimatedSection";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  center = false,
}: SectionHeadingProps) {
  return (
    <AnimatedSection className={center ? "text-center" : ""}>
      <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400 mb-3">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4 leading-tight">
        {title}
      </h2>
      {description && (
        <p
          className={`text-slate-400 text-lg leading-relaxed ${
            center ? "max-w-2xl mx-auto" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
