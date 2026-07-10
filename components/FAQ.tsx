import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "O Kryps é gratuito?",
    answer:
      "Sim. Todas as funcionalidades — painel, gastos fixos, assinaturas, metas e projeção de dívidas — são gratuitas para começar.",
  },
  {
    question: "Preciso conectar minha conta bancária?",
    answer:
      "Não. Você cadastra sua renda, gastos e assinaturas manualmente, direto no app. Sem acesso a dados bancários.",
  },
  {
    question: "Meus dados ficam salvos onde?",
    answer:
      "Suas informações ficam salvas localmente no seu dispositivo, com total privacidade sobre sua vida financeira.",
  },
  {
    question: "O app funciona no iOS e Android?",
    answer: "Sim, o Kryps está disponível tanto para iOS quanto para Android 🧡",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-orange)]">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Ainda com dúvidas?
          </h2>
        </Reveal>

        <dl className="mt-14 flex flex-col divide-y divide-[color:var(--color-border)]">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 80} className="py-6">
              <dt className="text-lg font-semibold text-black">{faq.question}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">
                {faq.answer}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
