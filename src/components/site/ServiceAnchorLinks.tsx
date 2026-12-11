import { Link } from "@tanstack/react-router";

const cls = "font-semibold text-primary underline underline-offset-2 hover:text-[var(--brand-dark)]";

/** In-text links with exact anchors pointing to the main service pages. */
export function ServiceAnchorLinks({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      Precisa de ajuda com seu equipamento? Conheça nosso{" "}
      <Link to="/conserto-paleteira-hidraulica-cascavel" className={cls}>conserto de paleteira em Cascavel</Link>, o serviço de{" "}
      <Link to="/manutencao-paleteiras-hidraulicas-cascavel" className={cls}>manutenção de paleteira hidráulica</Link>, o{" "}
      <Link to="/locacao-paleteiras-hidraulicas-cascavel" className={cls}>aluguel de paleteira em Cascavel</Link> e a venda de{" "}
      <Link to="/venda-pecas-paleteiras" className={cls}>peças para paleteira</Link>. Também fazemos{" "}
      <Link to="/reparo-cilindro-hidraulico-cascavel" className={cls}>reparo de cilindro hidráulico</Link> e{" "}
      <Link to="/conserto-macaco-hidraulico-cascavel" className={cls}>conserto de macaco hidráulico</Link>.
    </p>
  );
}
