'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocale, useTranslations } from 'next-intl';
import { Mail, Phone, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type ContactFormData = {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  website?: string;
};

export default function ContactForm() {
  const locale = useLocale();
  const t = useTranslations('contact');
  const form = useTranslations('contact.form');
  const contactSchema = z.object({
    name: z.string().min(2, form('validation.nameTooShort')),
    email: z.string().email(form('validation.emailInvalid')),
    company: z.string().optional(),
    subject: z.string().min(2, form('validation.subjectTooShort')),
    message: z.string().min(10, form('validation.messageTooShort')),
    website: z.string().optional(),
  });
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
          locale,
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
            {form('name')}
          </label>
          <input
            {...register('name')}
            id="contact-name"
            className="field"
            placeholder={form('namePlaceholder')}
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
            placeholder={form('emailPlaceholder')}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-company">
          {form('company')}
        </label>
        <input
          {...register('company')}
          id="contact-company"
          className="field"
          placeholder={form('companyPlaceholder')}
        />
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-subject">
          {form('subject')}
        </label>
        <input
          {...register('subject')}
          id="contact-subject"
          className="field"
          placeholder={form('subjectPlaceholder')}
        />
        {errors.subject && <span className="field-error">{errors.subject.message}</span>}
      </div>

      <div className="space-y-2">
        <label className="field-label" htmlFor="contact-message">
          {form('message')}
        </label>
        <textarea
          {...register('message')}
          id="contact-message"
          rows={5}
          className="field"
          placeholder={form('messagePlaceholder')}
        />
        {errors.message && <span className="field-error">{errors.message.message}</span>}
      </div>

      {/* Honeypot caché */}
      <div className="absolute -top-10 -left-10 opacity-0 pointer-events-none">
        <label>{form('honeypot')}</label>
        <input {...register('website')} aria-hidden="true" tabIndex={-1} autoComplete="off" />
      </div>

      <Button variant="primary" disabled={isSubmitting || status === 'loading'} className="w-full md:w-auto">
        {isSubmitting ? form('sending') : t('primary')}
      </Button>

      <div className="mt-8 pt-6 border-t border-line grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {[
          {
            id: 'location',
            Icon: Building2,
            label: t('city'),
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