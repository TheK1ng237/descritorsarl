'use client';

import { useState } from 'react';

export function ArticleActions({ isFrench }: { isFrench: boolean }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="btn btn-outline !px-4 !py-2.5 text-xs" onClick={() => void copyLink()}>
      {copied
        ? (isFrench ? 'Lien copié' : 'Link copied')
        : (isFrench ? 'Copier le lien' : 'Copy link')}
    </button>
  );
}
