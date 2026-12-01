import { notFound } from "next/navigation";
import { RouteStub } from "@/components/layout/RouteStub";
import { getIndustryBySlug, industries } from "@/content/industries";

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export default async function IndustryDetailStubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <RouteStub
      code={ind.code}
      title={ind.title}
      description={ind.summary}
      targetPhase="PHASE 3 INDUSTRY TEMPLATE"
    />
  );
}

