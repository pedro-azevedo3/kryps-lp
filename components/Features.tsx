import { FeatureSpotlight } from "./FeatureSpotlight";
import { Reveal } from "./Reveal";

const gridFeatures = [
  {
    title: "Onboarding personalizado",
    description:
      "Cinco perguntas rápidas sobre sua renda, fontes extras e objetivos configuram todo o app do seu jeito.",
    icon: "👋",
  },
  {
    title: "Editar com um swipe",
    description:
      "Arraste qualquer gasto ou assinatura para a esquerda e edite ou exclua na hora, sem menus escondidos.",
    icon: "👆",
  },
  {
    title: "Sincronização automática",
    description:
      "Cadastrou uma assinatura em Gastos? Ela aparece na aba Assinaturas — e vice-versa. Sempre em sincronia.",
    icon: "🔄",
  },
  {
    title: "Sugestão de economia",
    description:
      "O Kryps calcula automaticamente quanto vale a pena guardar todo mês, com base em 20% da sua renda.",
    icon: "✨",
  },
  {
    title: "Categorias completas",
    description:
      "Cartão de crédito, luz, água, aluguel, internet, financiamentos — organize cada gasto fixo do seu jeito.",
    icon: "🗂️",
  },
  {
    title: "Perfil sempre editável",
    description:
      "Mudou de ideia sobre sua reserva de emergência? Ajuste direto no card, sem refazer o cadastro inteiro.",
    icon: "⚙️",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-orange)]">
            Funcionalidades
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Tudo o que você precisa para organizar sua vida financeira
          </h2>
          <p className="mt-4 text-lg text-[color:var(--color-text-secondary)]">
            Um app só, com tudo o que importa: renda, gastos fixos, assinaturas e metas —
            conectados de verdade.
          </p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24">
          <FeatureSpotlight
            eyebrow="Gastos fixos"
            title="Controle total das suas contas do mês"
            description="Cadastre cartão de crédito, aluguel, financiamentos e mais. Compras parceladas mostram exatamente quantas parcelas faltam."
            bullets={[
              "Gastos recorrentes ou parcelados, no mesmo lugar",
              "Assinaturas aparecem automaticamente aqui também",
              "Total do mês e sugestão de reserva sempre visíveis",
            ]}
            image="/screenshots/gastos.jpg"
            imageAlt="Tela de Gastos fixos do app Kryps"
          />

          <FeatureSpotlight
            eyebrow="Assinaturas"
            title="Nunca mais leve um susto na fatura"
            description="Veja todas as suas assinaturas ativas, quanto custam por mês e quando a próxima cobrança acontece."
            bullets={[
              "Alerta de cobranças nos próximos 7 dias",
              "Ative ou pause assinaturas com um toque",
              "Ciclo mensal ou anual, calculado automaticamente por mês",
            ]}
            image="/screenshots/assinaturas.jpg"
            imageAlt="Tela de Assinaturas do app Kryps"
            reverse
          />

          <FeatureSpotlight
            eyebrow="Metas"
            title="Reserva de emergência calculada pra você"
            description="Responda uma pergunta no cadastro e o Kryps calcula sozinho quanto você precisa guardar — e atualiza sempre que seus gastos mudam."
            bullets={[
              "Meta de reserva de emergência criada automaticamente",
              "Metas de viagem, carro, investimentos e mais",
              "Acompanhe o progresso de cada meta com um toque",
            ]}
            image="/screenshots/metas.jpg"
            imageAlt="Tela de Metas do app Kryps"
          />

          <FeatureSpotlight
            eyebrow="Projeção de dívidas"
            title="Veja até 24 meses à frente"
            description="Um carrossel mostra o total previsto de gastos fixos, parcelas e assinaturas mês a mês, para você nunca ser pego de surpresa."
            bullets={[
              "Parcelas somem da projeção assim que terminam",
              "Toque em qualquer mês para ver o detalhe",
              "Planeje compras grandes com meses de antecedência",
            ]}
            image="/screenshots/projecao.jpg"
            imageAlt="Projeção de dívidas do app Kryps"
            reverse
          />
        </div>

        <div className="mt-28 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {gridFeatures.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <div className="h-full rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)] p-6 transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-lg hover:shadow-black/5">
                <span className="text-2xl">{feature.icon}</span>
                <h4 className="mt-4 text-lg font-semibold text-black">{feature.title}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
