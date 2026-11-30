import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contact-schema';
import enMessages from '@/messages/en.json';
import frMessages from '@/messages/fr.json';

export async function POST(request: Request) {
  let messages = frMessages;
  try {
    const body = await request.json();
    if (body && typeof body === 'object' && body.locale === 'en') {
      messages = enMessages;
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: messages.contact.api.serviceUnavailable },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: messages.contact.api.invalidData },
        { status: 400 },
      );
    }

    const { name, email, company, subject, message } = parsed.data;

    const to = process.env.CONTACT_EMAIL || 'contact@example.com';
    const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
    const apiMessages = messages.contact.api;

    const response = await resend.emails.send({
      from,
      to,
      subject: apiMessages.emailSubject.replace('{subject}', subject),
      text: `
${apiMessages.emailIntro}

${apiMessages.nameLabel}: ${name}
${apiMessages.emailLabel}: ${email}
${apiMessages.companyLabel}: ${company || apiMessages.companyEmpty}
${apiMessages.subjectLabel}: ${subject}

${apiMessages.messageLabel}:
${message}
      `.trim(),
      replyTo: email,
    });

    if (response.error) {
      console.error('Erreur Resend:', response.error);
      return NextResponse.json(
        { error: apiMessages.sendFailed },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true, id: response.data?.id }, { status: 200 });
  } catch (error) {
    console.error('Erreur formulaire contact:', error);
    return NextResponse.json(
      { error: messages.contact.api.serverError },
      { status: 500 },
    );
  }
}