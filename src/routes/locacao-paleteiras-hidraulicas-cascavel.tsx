import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { createFileRoute } from "@tanstack/react-router";
import { ServicePageShell, H2, P } from "@/components/site/ServicePageShell";
import { CheckCircle2 } from "lucide-react";
import { CityLinks } from "@/components/site/CityLinks";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/locacao-paleteiras-hidraulicas-cascavel")({
  head: () => ({
    meta: [
      { title: "Aluguel de Paleteira em Cascavel | Diária a Mensal–Hidraumil" },
      { name: "description", content: "Aluguel de paleteira em Cascavel: manual, semielétrica e elétrica com planos diário, semanal, quinzenal e mensal. Consulte valores pelo WhatsApp." },
      { property: "og:title", content: "Aluguel de Paleteira em Cascavel | Diária a Mensal–Hidraumil" },
      { property: "og:description", content: "Aluguel de paleteira em Cascavel: manual, semielétrica e elétrica com planos diário, semanal, quinzenal e mensal. Consulte valores pelo WhatsApp." },
      { property: "og:url", content: "https://hidraumil.com.br/locacao-paleteiras-hidraulicas-cascavel" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aluguel de Paleteira em Cascavel | Diária a Mensal–Hidraumil" },
      { name: "twitter:description", content: "Aluguel de paleteira em Cascavel: manual, semielétrica e elétrica com planos diário, semanal, quinzenal e mensal. Consulte valores pelo WhatsApp." },
    ],
    links: [{ rel: "canonical", href: "https://hidraumil.com.br/locacao-paleteiras-hidraulicas-cascavel" }],
  }),
  component: Page,
});

const incluido = [
  "Paleteira revisada e em perfeitas condições",
  "Manutenção preventiva inclusa no plano",
  "Substituição imediata em caso de falha",
  "Entrega e retirada no seu galpão em Cascavel",
  "Suporte técnico durante todo o contrato",
  "Sem custos com peças de desgaste",
];

const modelos = [
  { n: "Paleteira manual 2 t", cap: "Até 2.000 kg", uso: "Supermercados, lojas, depósitos e cargas leves a médias em pisos regulares." },
  { n: "Paleteira manual 2,5 t / 3 t", cap: "Até 2.500 kg ou 3.000 kg", uso: "Indústrias, atacadistas, cooperativas e docas com paletes pesados." },
  { n: "Paleteira semielétrica", cap: "Consulte a capacidade do modelo", uso: "Elevação elétrica com tração manual: menos esforço em operações com muitos ciclos por dia." },
  { n: "Paleteira elétrica", cap: "Consulte a capacidade do modelo", uso: "Tração e elevação elétricas para longas distâncias, rampas e centros de distribuição." },
];

const planos = [
  { n: "Diária", desc: "Para inventários, mudanças, descarregamentos e eventos pontuais." },
  { n: "Semanal", desc: "Para picos de recebimento, promoções e obras de curta duração." },
  { n: "Quinzenal", desc: "Para cobrir o período em que sua paleteira está no conserto." },
  { n: "Mensal", desc: "Para operação contínua, sazonalidade de safra e fim de ano.", featured: true },
];

const passos = [
  { t: "Orçamento", d: "Informe pelo WhatsApp o modelo, a quantidade, a cidade e o período. Enviamos a proposta com valores e disponibilidade." },
  { t: "Entrega", d: "A paleteira é entregue revisada no seu endereço, na data combinada." },
  { t: "Uso com suporte", d: "Durante o contrato você tem suporte técnico; se houver falha, providenciamos o reparo ou a substituição." },
  { t: "Retirada", d: "Ao final do período retiramos o equipamento no local, sem trabalho extra para sua equipe." },
];

const faq = [
  { q: "Quais modelos de paleteira estão disponíveis para aluguel?", a: "Paleteiras manuais de 2 t, 2,5 t e 3 t, além de modelos semielétricos e elétricos. Consulte a disponibilidade pelo WhatsApp (45) 99913-0659." },
  { q: "Qual o período mínimo de aluguel?", a: "Trabalhamos com planos diário, semanal, quinzenal e mensal. Informe o período desejado para receber a proposta." },
  { q: "Quanto custa o aluguel de paleteira em Cascavel?", a: "O valor depende do modelo, da quantidade e do período. Consulte valores pelo WhatsApp (45) 99913-0659." },
  { q: "A entrega e a retirada estão incluídas?", a: "Sim, entregamos e retiramos a paleteira no seu endereço em Cascavel e região. As condições para outras cidades são combinadas no orçamento." },
  { q: "E se a paleteira alugada apresentar defeito?", a: "Você tem suporte durante todo o contrato. Em caso de falha, providenciamos o reparo ou a substituição do equipamento." },
];

function Page() {
  return (
    <>
    <ServicePageShell
      title="Aluguel de Paleteira em Cascavel – Manual, Semielétrica e Elétrica"
      subtitle="Aluguel mensal flexível com equipamentos revisados e manutenção inclusa. Ideal para indústrias, supermercados, operações logísticas e demandas temporárias."
      serviceName="Locação de paleteiras hidráulicas em Cascavel"
    >
      <section>
        <H2>Por que alugar em vez de comprar?</H2>
        <P>
          A locação de paleteiras hidráulicas é a melhor escolha quando você precisa do equipamento mas não quer imobilizar capital, lidar com depreciação ou se preocupar com manutenção. Com a Hidraumil, você paga uma mensalidade fixa e recebe um equipamento sempre pronto para operar — se algo acontecer, trocamos na hora.
        </P>
      </section>

      <section>
        <H2>O que está incluído na locação?</H2>
        <ul className="mt-4 grid sm:grid-cols-2 gap-3">
          {incluido.map((i, idx) => (
            <li key={idx} className="flex items-start gap-3 rounded-xl bg-[#FEF3EC] p-4">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-secondary">{i}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <H2>Quando a locação de paleteira é a melhor opção?</H2>
        <P>
          Inventário anual com aumento temporário da demanda; obras e expansões com necessidade pontual de movimentação de carga; picos sazonais de produção (final de ano, safras, datas comerciais); empresas iniciando operação que não querem investir em ativos; reposição enquanto a paleteira própria está em manutenção. Em todos esses cenários, a locação entrega previsibilidade e zero dor de cabeça.
        </P>
      </section>

      <section>
        <H2>Modelos disponíveis para aluguel</H2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {modelos.map(m => (
            <div key={m.n} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold text-secondary">{m.n}</h3>
              <p className="mt-1 text-sm font-semibold text-primary">{m.cap}</p>
              <p className="mt-3 text-muted-foreground">{m.uso}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <H2>Planos de aluguel</H2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {planos.map(p => (
            <div key={p.n} className={`rounded-2xl border p-7 bg-card shadow-sm ${p.featured ? "border-primary ring-2 ring-primary/30" : "border-border"}`}>
              <h3 className="text-2xl font-semibold text-secondary">{p.n}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-2">Consulte valores pelo WhatsApp</a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <H2>Como funciona o aluguel</H2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p, i) => (
            <li key={p.t} className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-xl font-semibold text-secondary">{i + 1}. {p.t}</h3>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <H2>Locação com manutenção inclusa</H2>
        <P>
          Toda paleteira locada conta com manutenção preventiva inclusa no plano. Você não se preocupa com peças, óleo ou paradas: nós cuidamos disso. Em caso de falha, fazemos a substituição imediata por outro equipamento equivalente, garantindo continuidade da sua operação em Cascavel e região.
        </P>
      </section>

      <CityLinks intro="Entregamos paleteiras alugadas em Cascavel e nas cidades do Oeste do Paraná. Veja as páginas de cada cidade:" />
      <ServiceFAQ questions={faq} />
    </ServicePageShell>
    </>
  );
}
