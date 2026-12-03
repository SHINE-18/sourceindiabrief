import type { Metadata } from "next";
import { PageOpening } from "@/components/layout/PageOpening";
import { DynamicMachineExplorer } from "@/components/features/DynamicFeatures";

export const metadata: Metadata = {
  title: "Machine Explorer",
  description:
    "Inspect a jaw crusher or belt conveyor, identify its components and add the parts you need to a quotation.",
  alternates: { canonical: "/machine-explorer" },
};

export default function MachineExplorerPage() {
  return (
    <main id="main-content">
      <PageOpening
        label="Machine explorer"
        title="From machine to component."
        summary="Inspect a jaw crusher or a belt conveyor. Select a subsystem to see its function, open its component family or add the part to your RFQ."
        image="/images/open-drive-assembly.jpg"
        imageAlt="Open drive assembly with meshing gears and output shaft"
      />
      <section className="site-width scene">
        <DynamicMachineExplorer />
      </section>
    </main>
  );
}
