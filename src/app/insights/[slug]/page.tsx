import { RouteStub } from "@/components/layout/RouteStub";

export default async function InsightDetailStubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <RouteStub
      code="ARTICLE"
      title={slug}
      description="MDX insight detail rendering and Article JSON-LD will be enabled in Phase 5."
      targetPhase="PHASE 5 ARTICLE ROUTE"
    />
  );
}

