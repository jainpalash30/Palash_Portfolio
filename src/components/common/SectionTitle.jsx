export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 sm:mb-10">
      {eyebrow ? (
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent sm:text-sm">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-tight text-textMain">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-4xl text-base text-textSub sm:text-lg md:text-xl">{subtitle}</p>
      ) : null}
    </div>
  );
}
