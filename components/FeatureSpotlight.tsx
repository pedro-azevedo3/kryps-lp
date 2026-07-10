import { PhoneMockup } from "./PhoneMockup";
import { Reveal } from "./Reveal";

interface FeatureSpotlightProps {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export function FeatureSpotlight({
  eyebrow,
  title,
  description,
  bullets,
  image,
  imageAlt,
  reverse,
}: FeatureSpotlightProps) {
  return (
    <div
      className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <Reveal className="text-center lg:text-left">
        <span className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-orange)]">
          {eyebrow}
        </span>
        <h3 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          {title}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-[color:var(--color-text-secondary)] lg:mx-0">
          {description}
        </p>
        <ul className="mx-auto mt-6 flex max-w-md flex-col gap-3 lg:mx-0">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-left">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-orange-light)]">
                <svg viewBox="0 0 12 12" className="h-3 w-3 fill-[color:var(--color-orange-dark)]">
                  <path d="M4.6 8.6 2 6l-.9.9L4.6 10.4 11 4l-.9-.9z" />
                </svg>
              </span>
              <span className="text-[15px] text-black/80">{bullet}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="flex justify-center" delay={150}>
        <PhoneMockup src={image} alt={imageAlt} />
      </Reveal>
    </div>
  );
}
