import { ServiceFAQ } from "@/components/site/ServiceFAQ";
import { createFileRoute } from "@tanstack/react-router";
import { ServicePageShell, H2, P } from "@/components/site/ServicePageShell";
import { Cog, Disc3, CircleDot, Layers, Droplets, Grip, GitBranch, Link2 } from "lucide-react";

export const Route = createFileRoute("/venda-pecas-paleteiras")({
  head: () => ({
    meta: [
      { title: "Peças para Paleteira em Cascavel | Hidraumil" },
      { name: "description", content: "Peças para paleteira em Cascavel: rodas, kits de vedação, bombas, cilindros, garfos e rolamentos Paletrans, Brasilfork, Vonder e Still. Peça no WhatsApp." },
      { property: "og:title", content: "Peças para Paleteira em Cascavel | Hidraumil" },
      { property: "og:description", content: "Peças para paleteira em Cascavel: rodas, kits de vedação, bombas, cilindros, garfos e rolamentos Paletrans, Brasilfork, Vonder e Still. Peça no WhatsApp." },
      { property: "og:url", content: "https://hidraumil.com.br/venda-pecas-paleteiras" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://hidraumil.com.br/venda-pecas-paleteiras" }],
  }),
  component: Page,
});

const categorias = [
  { icon: Disc3, t: "Rodas de carga e direcionais", d: "Rodas de poliuretano e nylon, simples e tandem, com ou sem rolamento." },
  { icon: CircleDot, t: "Kits de vedação e reparo", d: "Kits completos para bomba e cilindro, retentores e anéis o-ring." },
  { icon: Droplets, t: "Bombas hidráulicas", d: "Bombas completas e componentes, válvulas de descida e de alívio." },
  { icon: Cog, t: "Cilindros", d: "Cilindros completos, hastes e pistões para os principais modelos." },
  { icon: Layers, t: "Garfos", d: "Garfos e componentes de estrutura, pinos e buchas de articulação." },
  { icon: GitBranch, t: "Rolamentos", d: "Rolamentos de rodas, eixos e articulações." },
  { icon: Link2, t: "Molas", d: "Molas do timão, de retorno e do gatilho de comando." },
  { icon: Grip, t: "Timão e comando", d: "Empunhaduras, gatilhos, correntes e hastes de comando." },
];

const marcas = ["Paletrans", "Brasilfork", "Vonder", "Still", "e outras marcas do mercado"];

const faq = [
  { q: "Vocês vendem peças para quais marcas de paleteira?", a: "Atendemos Paletrans, Brasilfork, Vonder, Still e outras marcas. Envie a marca e o modelo pelo WhatsApp (45) 99913-0659 para confirmar a peça." },
  { q: "Como sei qual peça minha paleteira precisa?", a: "Envie fotos da peça e da placa de identificação pelo WhatsApp. A equipe identifica o item correto e confirma a disponibilidade." },
  { q: "Vocês também instalam a peça?", a: "Sim. Se preferir, fazemos a troca na oficina com o conserto de paleteira, e o serviço sai com garantia por escrito." },
];

function Page() {
  return (
    <ServicePageShell
      title="Peças para Paleteira em Cascavel"
      subtitle="Ampla linha de peças originais e compatíveis com entrega rápida em Cascavel e região Oeste do Paraná."
      serviceName="Venda de peças para paleteiras hidráulicas"
    >
      <section>
        <H2>Categorias de peças disponíveis</H2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categorias.map((c, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition">
              <c.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-secondary">{c.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <H2>Marcas atendidas</H2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {marcas.map(m => <li key={m} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-secondary">{m}</li>)}
        </ul>
      </section>

      <section>
        <H2>Solicite a peça que você precisa</H2>
        <P>
          Envie pelo WhatsApp a marca, modelo e — se possível — o código da peça ou foto do componente. Nossa equipe localiza o item correto, confirma disponibilidade e envia orçamento com prazo de entrega. Trabalhamos com peças de procedência e garantia.
        </P>
      </section>
      <ServiceFAQ questions={faq} />
    </ServicePageShell>
  );
}
