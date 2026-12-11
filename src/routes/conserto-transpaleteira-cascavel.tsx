import { createFileRoute } from "@tanstack/react-router";
import { HydraulicRepairServicePage } from "@/components/site/HydraulicRepairServicePage";
import { repairServiceHead } from "@/lib/hydraulic-repair-services";
import { transpaleteiraService } from "@/lib/new-repair-services";

export const Route = createFileRoute("/conserto-transpaleteira-cascavel")({
  head: () => repairServiceHead(transpaleteiraService),
  component: () => <HydraulicRepairServicePage service={transpaleteiraService} />,
});
