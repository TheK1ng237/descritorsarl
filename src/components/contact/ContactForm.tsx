'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Mail, Phone, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const createContactSchema = (isFrench: boolean) =>
  z.object({
    name: z
      .string()
      .min(2, isFrench ? 'Nom trop court' : 'Name is too short'),
    email: z
      .string()
      .email(isFrench ? 'Adresse email invalide' : 'Invalid email address'),
    company: z.string().optional(),
    subject: z
      .string()
      .min(2, isFrench ? 'Sujet trop court' : 'Subject is too short'),
    message: z
      .string()
      .min(10, isFrench ? 'Message trop court' : 'Message is too short'),
    website: z.string().optional(),
  });

type ContactFormData = z.infer<ReturnType<typeof createContactSchema>>;

export default function ContactForm({ locale }: { locale: string }) {
  const isFrench = locale === 'fr';
  const t = useTranslations('contact');
  const contactSchema = createContactSchema(isFrench);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot : si le champ caché est rempli, on ignore silencieusement
    if (data.website) {
      setStatus('success');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company,
          subject: data.subject,
          message: data.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {status === 'success' && (
        <div className="bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-card">
          {t('success')}
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-600/10 border border-red-600/20 text-red-600 px-4 py-3 rounded-card">
          {t('error')}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="field-label" htmlFor="contact-name">
            {isFrench ? 'Nom' : 'Name'}
          </label>
          <input
            {...register('name')}
            id="contact-name"
            className="field"
            placeholder={isFrench ? 'Votre nom' : 'Your name'}
          />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>
        <div className="space-y-2">
          <label className="field-label" htmlFor="contact-email">
            Email
          </label>
          <input
            {...register('email')}
            id="contact-email"
            type="email"
            className="field"
            placeholder={isFrench ? 'prenom@entreprise.com' : 'name@company.com'}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-company">
          {isFrench ? 'Entreprise' : 'Company'}
        </label>
        <input
          {...register('company')}
          id="contact-company"
          className="field"
          placeholder={isFrench ? 'Votre entreprise' : 'Your company'}
        />
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-subject">
          {isFrench ? 'Sujet' : 'Subject'}
        </label>
        <input
          {...register('subject')}
          id="contact-subject"
          className="field"
          placeholder={
            isFrench ? 'Refonte de site web' : 'Website redesign'
          }
        />
        {errors.subject && <span className="field-error">{errors.subject.message}</span>}
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          {...register('message')}
          id="contact-message"
          rows={5}
          className="field"
          placeholder={
            isFrench ? 'Décrivez votre besoin...' : 'Tell us about your needs...'
          }
        />
        {errors.message && <span className="field-error">{errors.message.message}</span>}
      </div>

      {/* Honeypot caché */}
      <div className="absolute -top-10 -left-10 opacity-0 pointer-events-none">
        <label>{isFrench ? 'Laissez ce champ vide' : 'Leave this field empty'}</label>
        <input {...register('website')} aria-hidden="true" tabIndex={-1} autoComplete="off" />
      </div>

      <Button variant="primary" disabled={isSubmitting || status === 'loading'} className="w-full md:w-auto">
        {isSubmitting
          ? isFrench
            ? 'Envoi en cours…'
            : 'Sending…'
          : t('primary')}
      </Button>

      <div className="mt-8 pt-6 border-t border-line grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {[
          {
            id: 'location',
            Icon: Building2,
            label: isFrench ? 'Douala, Cameroun' : 'Douala, Cameroon',
          },
          { id: 'mail', Icon: Mail, label: 'contact@descriptor-sarl.com' },
          { id: 'phone', Icon: Phone, label: '+237 674 05 55 96' },
        ].map(({ id, Icon, label }) => (
          <div key={id} className="flex items-start gap-3">
            <Icon size={18} className="text-primary mt-0.5" />
            <span className="text-ink-muted">{label}</span>
          </div>
        ))}
      </div>
    </form>
  );
}