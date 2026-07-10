import { Reveal } from "./Reveal";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8.86-.16 1.75-.83 3.09-.75 1.65.13 2.9.79 3.53 1.94-2.99 1.7-2.24 5.31.36 6.55-.51 1.34-1.19 2.66-2.06 4.43zM13.73 3.56c.07 1.68-1.28 3.29-2.67 3.36-.03-1.55 1.24-3.29 2.67-3.36z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M4 3.5v17a1 1 0 0 0 1.5.87l14-8.5a1 1 0 0 0 0-1.74l-14-8.5A1 1 0 0 0 4 3.5z" />
    </svg>
  );
}

const stores = [
  {
    href: "#",
    icon: AppleIcon,
    label: "Baixar na",
    store: "App Store",
  },
  {
    href: "#",
    icon: PlayIcon,
    label: "Disponível no",
    store: "Google Play",
  },
];

export function Download() {
  return (
    <section id="download" className="relative overflow-hidden bg-black py-24">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[color:var(--color-orange)]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[color:var(--color-orange)]/10 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Baixe o Kryps agora
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Disponível para iOS e Android. Comece a organizar sua vida financeira hoje mesmo.
          </p>
        </Reveal>

        <Reveal
          delay={150}
          className="mx-auto mt-10 flex max-w-md flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {stores.map(({ href, icon: Icon, label, store }) => (
            <a
              key={store}
              href={href}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-white transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <Icon />
              <span className="text-left leading-tight">
                <span className="block text-[11px] text-white/60">{label}</span>
                <span className="block text-base font-semibold">{store}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <p className="mt-6 text-xs text-white/40">
          Gratuito para começar. Sem necessidade de conectar sua conta bancária.
        </p>
      </div>
    </section>
  );
}
