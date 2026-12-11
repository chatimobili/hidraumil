import { createFileRoute } from "@tanstack/react-router";
import { HydraulicRepairServicePage } from "@/components/site/HydraulicRepairServicePage";
import { repairServiceHead } from "@/lib/hydraulic-repair-services";
import { prensaHidraulicaService } from "@/lib/new-repair-services";

export const Route = createFileRoute("/conserto-prensa-hidraulica-cascavel")({
  head: () => repairServiceHead(prensaHidraulicaService),
  component: () => <HydraulicRepairServicePage service={prensaHidraulicaService} />,
});
