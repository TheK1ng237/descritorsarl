import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contact-schema';

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Service temporairement indisponible' },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Données invalides' }, { status: 400 });
    }

    const { name, email, company, subject, message } = parsed.data;

    const to = process.env.CONTACT_EMAIL || 'contact@example.com';
    const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    const response = await resend.emails.send({
      from,
      to,
      subject: `[Descriptor SARL] Nouveau message : ${subject}`,
      text: `
Nouveau message de contact via le site Descriptor SARL.

Nom: ${name}
Email: ${email}
Entreprise: ${company || 'Non renseignée'}
Sujet: ${subject}

Message:
${message}
      `.trim(),
      replyTo: email,
    });

    if (response.error) {
      console.error('Erreur Resend:', response.error);
      return NextResponse.json({ error: 'Échec de l’envoi' }, { status: 502 });
    }

    return NextResponse.json({ success: true, id: response.data?.id }, { status: 200 });
  } catch (error) {
    console.error('Erreur formulaire contact:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}