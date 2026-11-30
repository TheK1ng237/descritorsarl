'use client';

import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';

export function SiteFooter() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const isFrench = useLocale() === 'fr';

  return (
    <footer className="border-t border-line bg-surface py-14">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_0.8fr_1fr] lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo-descriptor.png"
                alt="Scriptor — Veille et web"
                width={2053}
                height={766}
                sizes="150px"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {t('description')}
            </p>
            <a
              className="mt-4 inline-block text-xs text-ink-muted underline decoration-line underline-offset-4 hover:text-ink"
              href="https://unsplash.com/license"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('imageCredits')}
            </a>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-label uppercase text-ink-muted">
              {t('navigation')}
            </h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="text-ink-muted hover:text-ink">{nav('home')}</Link></li>
              <li><Link href="/about" className="text-ink-muted hover:text-ink">{nav('about')}</Link></li>
              <li><Link href="/services" className="text-ink-muted hover:text-ink">{nav('services')}</Link></li>
              <li><Link href="/projects" className="text-ink-muted hover:text-ink">{nav('projects')}</Link></li>
              <li><Link href="/contact" className="text-ink-muted hover:text-ink">{nav('contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-label uppercase text-ink-muted">
              {t('contact')}
            </h2>
            <address className="not-italic text-sm leading-7 text-ink-muted">
              {isFrench ? 'Douala, Cameroun' : 'Douala, Cameroon'}<br />
              <a href="tel:+237674055596" className="hover:text-ink">
                +237 674 05 55 96
              </a>
              <br />
              <a href="mailto:contact@descriptor-sarl.com" className="hover:text-ink">
                contact@descriptor-sarl.com
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-xs text-ink-muted">
          © {new Date().getFullYear()} Descriptor SARL. {t('rights')}
        </div>
      </div>
    </footer>
  );
}
