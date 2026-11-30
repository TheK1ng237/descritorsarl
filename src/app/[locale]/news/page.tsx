import { redirect } from 'next/navigation';

export default function NewsRedirect({ params }: { params: { locale: string } }) {
  redirect(`/${params.locale}/blog`);
}
