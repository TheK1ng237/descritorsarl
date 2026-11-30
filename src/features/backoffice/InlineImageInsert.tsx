'use client';

import { useState, type ChangeEvent } from 'react';
import { getApiMessage } from '@/features/api/client';
import { uploadImage } from '@/features/api/uploads';

export function InlineImageInsert({
  isFrench,
  onInsert,
}: {
  isFrench: boolean;
  onInsert: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      onInsert(await uploadImage(file));
    } catch (uploadError) {
      setError(getApiMessage(
        uploadError,
        isFrench ? 'Le téléversement a échoué.' : 'The upload failed.',
      ));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="btn btn-outline w-fit cursor-pointer">
        {uploading
          ? (isFrench ? 'Téléversement…' : 'Uploading…')
          : (isFrench ? 'Insérer une image au curseur' : 'Insert image at cursor')}
        <input
          className="sr-only"
          type="file"
          accept=".png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp"
          disabled={uploading}
          onChange={(event) => void handleUpload(event)}
        />
      </label>
      <p className="text-xs text-ink-muted">
        {isFrench
          ? 'L’image sera insérée à la position du curseur dans le texte.'
          : 'The image will be inserted where the cursor is in the text.'}
      </p>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
