import { ContactDetail } from '@/features/backoffice/ContactInbox';

export default function BackofficeContactDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <ContactDetail id={params.id} />;
}
