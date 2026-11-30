import { notFound } from 'next/navigation';
import { ContentManager } from '@/features/backoffice/ContentManager';

const resources = ['services', 'references', 'news'] as const;

export default function BackofficeResourcePage({
  params,
}: {
  params: { resource: string };
}) {
  if (!resources.includes(params.resource as (typeof resources)[number])) notFound();
  return <ContentManager resource={params.resource as (typeof resources)[number]} />;
}
