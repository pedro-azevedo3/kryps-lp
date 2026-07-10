import { PhoneMockup } from "./PhoneMockup";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[color:var(--color-bg)]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] animate-float-slow rounded-full bg-[color:var(--color-orange-light)] blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:py-28">
        <div className="relative z-10 animate-fade-in-down text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-white px-4 py-1.5 text-xs font-semibold text-black/70 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-orange)]" />
            Controle financeiro sem complicação
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-6xl">
            Economize, invista e{" "}
            <span className="text-[color:var(--color-orange)]">construa patrimônio</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[color:var(--color-text-secondary)] lg:mx-0">
            O Kryps organiza sua renda, controla gastos fixos e assinaturas automaticamente,
            e te mostra exatamente quanto guardar todo mês — sem planilha, sem esforço.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#download"
              className="w-full rounded-full bg-black px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-black/10 transition duration-300 hover:scale-105 hover:bg-[color:var(--color-orange)] sm:w-auto"
            >
              Baixar agora
            </a>
            <a
              href="#features"
              className="w-full rounded-full border border-[color:var(--color-border)] bg-white px-8 py-4 text-center text-base font-semibold text-black transition duration-300 hover:scale-105 hover:border-black sm:w-auto"
            >
              Ver funcionalidades
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-[color:var(--color-text-secondary)] lg:justify-start">
            <div>
              <span className="block text-xl font-bold text-black">100%</span>
              gratuito para começar
            </div>
            <div className="h-8 w-px bg-[color:var(--color-border)]" />
            <div>
              <span className="block text-xl font-bold text-black">24 meses</span>
              de projeção de gastos
            </div>
          </div>
        </div>

        <div className="relative z-10 flex animate-fade-in-down justify-center [animation-delay:150ms]">
          <PhoneMockup src="/screenshots/painel.jpg" alt="Painel do app Kryps" priority />
        </div>
      </div>
    </section>
  );
}
