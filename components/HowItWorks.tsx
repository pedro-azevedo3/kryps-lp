import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Responda 5 perguntas rápidas",
    description:
      "Renda mensal, fontes extras, se você se considera regrado financeiramente e quantos meses de reserva faz sentido pra você.",
  },
  {
    number: "02",
    title: "Cadastre gastos e assinaturas",
    description:
      "Aluguel, cartão, internet, Netflix, academia — cada um na categoria certa, recorrente ou parcelado.",
  },
  {
    number: "03",
    title: "Acompanhe seu painel",
    description:
      "Renda total, saldo disponível e sugestão de economia mensal sempre atualizados, sem precisar calcular nada.",
  },
  {
    number: "04",
    title: "Defina e acompanhe metas",
    description:
      "Sua reserva de emergência já nasce calculada. Adicione metas de viagem, carro ou investimento quando quiser.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-[color:var(--color-bg)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-orange)]">
            Como funciona
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Do cadastro ao controle total, em minutos
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 100} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-base font-bold text-white transition-transform duration-300 hover:scale-110">
                {step.number}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-black">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="absolute right-[-1rem] top-6 hidden h-px w-8 bg-[color:var(--color-border)] lg:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
