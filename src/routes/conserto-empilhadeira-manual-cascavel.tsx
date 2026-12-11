import { createFileRoute } from "@tanstack/react-router";
import { HydraulicRepairServicePage } from "@/components/site/HydraulicRepairServicePage";
import { repairServiceHead } from "@/lib/hydraulic-repair-services";
import { empilhadeiraManualService } from "@/lib/new-repair-services";

export const Route = createFileRoute("/conserto-empilhadeira-manual-cascavel")({
  head: () => repairServiceHead(empilhadeiraManualService),
  component: () => <HydraulicRepairServicePage service={empilhadeiraManualService} />,
});
