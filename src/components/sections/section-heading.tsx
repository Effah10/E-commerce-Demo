export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}
        >
          <span
            className="h-1 w-8 rounded-full bg-gradient-to-r from-brand-green to-brand-blue"
            aria-hidden
          />
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          {description}
        </p>
      ) : null}
    </div>
  );
}
