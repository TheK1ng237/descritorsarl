'use client';

import Image from 'next/image';
import { useState, type ChangeEvent } from 'react';
import { apiRequest, getApiMessage } from '@/features/api/client';
import { uploadImage } from '@/features/api/uploads';

export function ImageUploadField({
  value,
  isFrench,
  onChange,
}: {
  value: string;
  isFrench: boolean;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (uploadError) {
      setError(
        getApiMessage(
          uploadError,
          isFrench ? 'Le téléversement a échoué.' : 'The upload failed.',
        ),
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {value && (
        <div className="relative aspect-video max-w-sm overflow-hidden rounded-field border border-line bg-surface">
          <Image
            src={value}
            alt={isFrench ? 'Aperçu de l’image' : 'Image preview'}
            fill
            sizes="(max-width: 640px) 100vw, 384px"
            unoptimized
            className="object-contain"
          />
        </div>
      )}
      <input
        className="field"
        type="file"
        accept=".png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp"
        disabled={uploading}
        aria-label={isFrench ? 'Choisir une image' : 'Choose an image'}
        onChange={(event) => void upload(event)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs text-ink-muted">
          {uploading
            ? isFrench
              ? 'Téléversement…'
              : 'Uploading…'
            : value
              ? isFrench
                ? 'Image téléversée'
                : 'Image uploaded'
              : isFrench
                ? 'Aucune image sélectionnée'
                : 'No image selected'}
        </p>
        {value && (
          <button type="button" className="text-xs text-ink-muted underline" onClick={() => onChange('')}>
            {isFrench ? 'Retirer l’image' : 'Remove image'}
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
