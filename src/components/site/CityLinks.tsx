import { Link } from "@tanstack/react-router";
import { CITIES } from "@/lib/citiesServed";

export function CityLinks({ title = "Cidades atendidas", intro }: { title?: string; intro: string }) {
  return (
    <section>
      <h2 className="text-3xl md:text-4xl font-semibold text-secondary leading-[1.15]">{title}</h2>
      <p className="mt-5 text-muted-foreground text-lg leading-[1.7]">{intro}</p>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <li><span className="block rounded-xl border border-primary bg-card px-4 py-3 text-sm font-semibold text-secondary">Cascavel (sede)</span></li>
        {CITIES.map(c => (
          <li key={c.citySlug}>
            <Link to={`/manutencao-paleteira-hidraulica-${c.citySlug}` as any} className="block rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary">{c.city}</Link>
          </li>
        ))}
        <li><Link to="/cidades-atendidas" className="block rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary">Todas as cidades</Link></li>
      </ul>
    </section>
  );
}
