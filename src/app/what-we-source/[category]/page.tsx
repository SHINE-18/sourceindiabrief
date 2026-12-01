import { notFound } from "next/navigation";
import { RouteStub } from "@/components/layout/RouteStub";
import { categories, getCategoryBySlug } from "@/content/categories";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export default async function CategoryStubPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  return (
    <RouteStub
      code={cat.code}
      title={cat.title}
      description={cat.summary}
      targetPhase="PHASE 2 CATEGORY TEMPLATE"
    />
  );
}

