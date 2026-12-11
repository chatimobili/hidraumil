import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://hidraumil.com.br";

interface SitemapEntry {
  path: string;
  canonicalUrl?: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
}

const LASTMOD = new Date().toISOString().slice(0, 10);



export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/assistencia-tecnica-equipamentos-hidraulicos-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-macaco-hidraulico-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/reparo-cilindro-hidraulico-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-transpaleteira-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-empilhadeira-manual-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-prensa-hidraulica-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-macaco-jacare-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/sobre-nos", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteiras-hidraulicas-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/conserto-paleteira-hidraulica-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/locacao-paleteiras-hidraulicas-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/venda-paleteiras-hidraulicas-cascavel", changefreq: "monthly", priority: "0.9" },
          { path: "/venda-pecas-paleteiras", changefreq: "monthly", priority: "0.8" },
          { path: "/blog", changefreq: "weekly", priority: "0.7" },
          { path: "/blog/guia-conserto-paleteira-hidraulica-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/principais-defeitos-paleteira-hidraulica", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/aluguel-paleteira-hidraulica-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/locacao-vs-compra-paleteira-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/manutencao-preventiva-paleteira-hidraulica", changefreq: "yearly", priority: "0.6" },
          { path: "/blog/quanto-custa-consertar-paleteira-hidraulica", changefreq: "yearly", priority: "0.6" },
          { path: "/blog/paleteira-manual-vs-hidraulica", changefreq: "yearly", priority: "0.6" },
          { path: "/blog/assistencia-tecnica-paleteira-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/pecas-paleteira-hidraulica-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/paleteira-industria-alimentos-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/paleteira-2000kg-vs-3000kg-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/seguranca-operacao-paleteira-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/oleo-hidraulico-paleteira-cascavel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/paleteira-cooperativas-oeste-parana", changefreq: "monthly", priority: "0.7" },
          { path: "/contato", changefreq: "yearly", priority: "0.7" },
          { path: "/cidades-atendidas", changefreq: "monthly", priority: "0.9" },
          { path: "/manutencao-paleteira-hidraulica-toledo", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-foz-do-iguacu", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-marechal-candido-rondon", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-medianeira", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-assis-chateaubriand", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-palotina", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-santa-helena", changefreq: "monthly", priority: "0.8" },
          { path: "/manutencao-paleteira-hidraulica-corbelia", changefreq: "monthly", priority: "0.8" },
        ];

        const urls = entries.map(e =>
          `  <url>\n    <loc>${e.canonicalUrl ?? `${BASE_URL}${e.path}`}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
        );


        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
