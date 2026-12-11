import { createFileRoute } from "@tanstack/react-router";
import { HydraulicRepairServicePage } from "@/components/site/HydraulicRepairServicePage";
import { repairServiceHead } from "@/lib/hydraulic-repair-services";
import { macacoJacareService } from "@/lib/new-repair-services";

export const Route = createFileRoute("/conserto-macaco-jacare-cascavel")({
  head: () => repairServiceHead(macacoJacareService),
  component: () => <HydraulicRepairServicePage service={macacoJacareService} />,
});
