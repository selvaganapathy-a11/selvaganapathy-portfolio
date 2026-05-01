export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">
        {eyebrow}
      </p>
      <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}