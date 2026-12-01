import { notFound } from "next/navigation";
import { RouteStub } from "@/components/layout/RouteStub";
import { getServiceBySlug, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((svc) => ({ slug: svc.slug }));
}

export default async function ServiceDetailStubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  return (
    <RouteStub
      code={svc.code}
      title={svc.title}
      description={svc.summary}
      targetPhase="PHASE 3 SERVICE TEMPLATE"
    />
  );
}

