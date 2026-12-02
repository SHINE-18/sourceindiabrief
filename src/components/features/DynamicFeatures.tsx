import dynamic from "next/dynamic";

function BlueprintDynamicSkeleton({ minHeightClass }: { minHeightClass: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-[4px] border border-line-paper bg-paper p-6 ${minHeightClass} flex items-center justify-center font-mono text-xs uppercase tracking-[0.12em] text-paper-steel`}
    >
      Loading interactive blueprint schematic...
    </div>
  );
}

export const DynamicMachineExplorer = dynamic(
  () => import("@/components/features/MachineExplorer").then((mod) => mod.MachineExplorer),
  {
    loading: () => <BlueprintDynamicSkeleton minHeightClass="min-h-[540px]" />,
  }
);

export const DynamicProcessVisualiser = dynamic(
  () => import("@/components/features/ProcessVisualiser").then((mod) => mod.ProcessVisualiser),
  {
    loading: () => <BlueprintDynamicSkeleton minHeightClass="min-h-[380px]" />,
  }
);

export const DynamicClusterMap = dynamic(
  () => import("@/components/features/ClusterMap").then((mod) => mod.ClusterMap),
  {
    loading: () => <BlueprintDynamicSkeleton minHeightClass="min-h-[460px]" />,
  }
);

