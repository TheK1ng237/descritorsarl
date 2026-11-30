'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useLocale } from 'next-intl';
import { apiRequest, extractList, getApiMessage } from '@/features/api/client';
import type { ApiPage, NewsItem, Reference, Service } from '@/features/api/types';
import { ImageUploadField } from './ImageUploadField';
import { InlineImageInsert } from './InlineImageInsert';

type ResourceName = 'services' | 'references' | 'news';
type Field = {
  name: string;
  label: { fr: string; en: string };
  type?: 'text' | 'textarea' | 'checkbox' | 'number' | 'date' | 'image';
  required?: boolean;
};
type FormValues = Record<string, string | boolean>;
type RecordData = Service | Reference | NewsItem;

const configs: Record<ResourceName, { fr: string; en: string; fields: Field[] }> = {
  services: {
    fr: 'Services',
    en: 'Services',
    fields: [
        { name: 'title', label: { fr: 'Titre', en: 'Title' }, required: true },
        { name: 'slug', label: { fr: 'Slug', en: 'Slug' }, required: true },
        { name: 'description', label: { fr: 'Description', en: 'Description' }, type: 'textarea', required: true },
        { name: 'category', label: { fr: 'Catégorie', en: 'Category' }, required: true },
        { name: 'features', label: { fr: 'Éléments (séparés par des virgules)', en: 'Features (comma separated)' }, type: 'textarea' },
        { name: 'icon', label: { fr: 'Icône', en: 'Icon' } },
        { name: 'order', label: { fr: 'Ordre', en: 'Order' }, type: 'number' },
        { name: 'isPublished', label: { fr: 'Publié', en: 'Published' }, type: 'checkbox' },
    ],
  },
  references: {
    fr: 'Références',
    en: 'References',
    fields: [
      { name: 'name', label: { fr: 'Nom', en: 'Name' }, required: true },
      { name: 'slug', label: { fr: 'Slug', en: 'Slug' }, required: true },
      { name: 'kind', label: { fr: 'Type', en: 'Category' }, required: true },
      { name: 'detail', label: { fr: 'Détails', en: 'Details' }, type: 'textarea', required: true },
      { name: 'logo', label: { fr: 'Logo', en: 'Logo' }, type: 'image' },
      { name: 'imageUrl', label: { fr: 'Image', en: 'Image' }, type: 'image' },
      { name: 'order', label: { fr: 'Ordre', en: 'Order' }, type: 'number' },
      { name: 'isPublished', label: { fr: 'Publié', en: 'Published' }, type: 'checkbox' },
    ],
  },
  news: {
    fr: 'Articles du blog',
    en: 'Blog articles',
    fields: [
      { name: 'title', label: { fr: 'Titre', en: 'Title' }, required: true },
      { name: 'slug', label: { fr: 'Slug', en: 'Slug' }, required: true },
      { name: 'excerpt', label: { fr: 'Résumé', en: 'Excerpt' }, type: 'textarea' },
      { name: 'content', label: { fr: 'Contenu', en: 'Content' }, type: 'textarea', required: true },
      { name: 'coverImage', label: { fr: 'Image de couverture', en: 'Cover image' }, type: 'image' },
      { name: 'locale', label: { fr: 'Langue', en: 'Locale' } },
      { name: 'publishedAt', label: { fr: 'Date de publication', en: 'Publication date' }, type: 'date' },
      { name: 'isPublished', label: { fr: 'Publié', en: 'Published' }, type: 'checkbox' },
    ],
  },
};

function getValue(item: Partial<RecordData>, name: string): string | boolean {
  const value = (item as Record<string, unknown>)[name];
  if (name === 'features' && Array.isArray(value)) return value.join(', ');
  if (name === 'publishedAt' && typeof value === 'string') return value.slice(0, 10);
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return String(value);
  return typeof value === 'string' ? value : '';
}

function toPayload(values: FormValues, resource: ResourceName): Record<string, unknown> {
  const payload: Record<string, unknown> = { ...values };
  if (resource === 'services') {
    payload.features = String(values.features || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    payload.order = Number(values.order || 0);
  }
  if (resource === 'references') payload.order = Number(values.order || 0);
  if (resource === 'news' && values.publishedAt) {
    payload.publishedAt = new Date(`${values.publishedAt}T00:00:00.000Z`).toISOString();
  } else if (resource === 'news') {
    delete payload.publishedAt;
  }
  return payload;
}

export function ContentManager({ resource }: { resource: ResourceName }) {
  const locale = useLocale();
  const isFrench = locale === 'fr';
  const config = configs[resource];
  const [records, setRecords] = useState<RecordData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selected, setSelected] = useState<RecordData | null | undefined>(undefined);
  const [values, setValues] = useState<FormValues>({});
  const [saving, setSaving] = useState(false);
  const contentInputRef = useRef<HTMLTextAreaElement>(null);
  const contentSelectionRef = useRef({ start: 0, end: 0 });

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await apiRequest<RecordData[] | ApiPage<RecordData>>(
        `${resource}?page=1&limit=100`,
      );
      setRecords(extractList(result));
    } catch (loadError) {
      setError(getApiMessage(loadError, isFrench ? 'Impossible de charger le contenu.' : 'Unable to load content.'));
    } finally {
      setLoading(false);
    }
  }, [isFrench, resource]);

  useEffect(() => {
    void load();
  }, [load]);

  const startCreate = () => {
    const initial: FormValues = {};
    for (const field of config.fields) {
      initial[field.name] =
        field.type === 'checkbox'
          ? field.name === 'isPublished' && resource !== 'news'
          : field.name === 'locale'
            ? locale
            : '';
    }
    setSelected(null);
    setValues(initial);
    contentSelectionRef.current = { start: 0, end: 0 };
    setSuccess('');
  };

  const startEdit = (record: RecordData) => {
    const initial: FormValues = {};
    for (const field of config.fields) initial[field.name] = getValue(record, field.name);
    setSelected(record);
    setValues(initial);
    const content = typeof initial.content === 'string' ? initial.content.length : 0;
    contentSelectionRef.current = { start: content, end: content };
    setSuccess('');
  };

  const insertInlineImage = (url: string) => {
    const content = String(values.content ?? '');
    const { start, end } = contentSelectionRef.current;
    const before = content.slice(0, start);
    const after = content.slice(end);
    const prefix = before && !before.endsWith('\n') ? '\n\n' : '';
    const suffix = after && !after.startsWith('\n') ? '\n\n' : '';
    const markdown = `![${isFrench ? 'Description de l’image' : 'Image description'}](${url})`;
    const insertion = `${prefix}${markdown}${suffix}`;
    const nextContent = `${before}${insertion}${after}`;
    const nextCursor = before.length + insertion.length;

    setValues((current) => ({ ...current, content: nextContent }));
    contentSelectionRef.current = { start: nextCursor, end: nextCursor };
    requestAnimationFrame(() => {
      contentInputRef.current?.focus();
      contentInputRef.current?.setSelectionRange(nextCursor, nextCursor);
    });
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    const itemId = selected && 'id' in selected ? selected.id : undefined;
    try {
      await apiRequest(
        itemId ? `${resource}/${encodeURIComponent(itemId)}` : resource,
        {
          method: itemId ? 'PUT' : 'POST',
          body: JSON.stringify(toPayload(values, resource)),
        },
      );
      setSelected(undefined);
      setSuccess(isFrench ? 'Modifications enregistrées.' : 'Changes saved.');
      await load();
    } catch (saveError) {
      setError(getApiMessage(saveError, isFrench ? 'Enregistrement impossible.' : 'Unable to save changes.'));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (record: RecordData) => {
    const name = 'title' in record ? record.title : record.name;
    if (!window.confirm(isFrench ? `Supprimer « ${name} » ?` : `Delete “${name}”?`)) return;
    setError('');
    setSuccess('');
    try {
      await apiRequest(`${resource}/${encodeURIComponent(record.id)}`, { method: 'DELETE' });
      setSuccess(isFrench ? 'Contenu supprimé.' : 'Content deleted.');
      await load();
    } catch (deleteError) {
      setError(getApiMessage(deleteError, isFrench ? 'Suppression impossible.' : 'Unable to delete content.'));
    }
  };

  const pageTitle = isFrench ? config.fr : config.en;
  const summary = useMemo(() => (record: RecordData) => (
    'title' in record ? record.title : record.name
  ), []);

  const renderEditor = () => (
    <form onSubmit={save} className="grid gap-5 p-5 md:grid-cols-2">
      <h2 className="h2 md:col-span-2">
        {selected ? (isFrench ? 'Modifier le contenu' : 'Edit content') : (isFrench ? 'Nouveau contenu' : 'New content')}
      </h2>
      {config.fields.map((field) => (
        <div
          key={field.name}
          className={`space-y-2 text-sm ${field.type === 'checkbox' ? 'flex items-center gap-3' : ''} ${field.type === 'textarea' || field.type === 'image' ? 'md:col-span-2' : ''}`}
        >
          {field.type === 'checkbox' ? (
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={Boolean(values[field.name])}
                onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.checked }))}
              />
              <span>{field.label[isFrench ? 'fr' : 'en']}</span>
            </label>
          ) : (
            <>
              <label className="field-label" htmlFor={`content-${resource}-${field.name}`}>
                {field.label[isFrench ? 'fr' : 'en']}
              </label>
              {field.type === 'image' ? (
                <ImageUploadField
                  value={String(values[field.name] ?? '')}
                  isFrench={isFrench}
                  onChange={(url) => setValues((current) => ({ ...current, [field.name]: url }))}
                />
              ) : field.type === 'textarea' ? (
                <div className="space-y-3">
                  {resource === 'news' && field.name === 'content' && (
                    <>
                      <p className="text-xs text-ink-muted">
                        {isFrench
                          ? 'Texte compatible Markdown : utilisez # Titre, **gras** ou - élément pour structurer votre article.'
                          : 'Markdown is supported: use # Heading, **bold**, or - item to structure your article.'}
                      </p>
                      <InlineImageInsert isFrench={isFrench} onInsert={insertInlineImage} />
                    </>
                  )}
                  <textarea
                    id={`content-${resource}-${field.name}`}
                    ref={resource === 'news' && field.name === 'content' ? contentInputRef : undefined}
                    className="field min-h-40"
                    required={field.required}
                    value={String(values[field.name] ?? '')}
                    onSelect={(event) => {
                      contentSelectionRef.current = {
                        start: event.currentTarget.selectionStart,
                        end: event.currentTarget.selectionEnd,
                      };
                    }}
                    onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
                  />
                </div>
              ) : (
                <input
                  id={`content-${resource}-${field.name}`}
                  className="field"
                  type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                  required={field.required}
                  value={String(values[field.name] ?? '')}
                  onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
                />
              )}
            </>
          )}
        </div>
      ))}
      <div className="flex gap-3 md:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? (isFrench ? 'Enregistrement…' : 'Saving…') : (isFrench ? 'Enregistrer' : 'Save')}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setSelected(undefined)}>
          {isFrench ? 'Annuler' : 'Cancel'}
        </button>
      </div>
    </form>
  );

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{isFrench ? 'Gestion du contenu' : 'Content management'}</p>
          <h1 className="h1 mt-2">{pageTitle}</h1>
        </div>
        <button type="button" className="btn btn-primary" onClick={startCreate}>
          {isFrench ? 'Créer' : 'Create'}
        </button>
      </div>

      {error && <p role="alert" className="mb-5 rounded-field bg-red-600/10 p-4 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="mb-5 rounded-field bg-primary/10 p-4 text-sm text-primary">{success}</p>}

      {selected === null && <div className="card mb-8">{renderEditor()}</div>}

      {loading ? (
        <p className="py-8 text-sm text-ink-muted">{isFrench ? 'Chargement…' : 'Loading…'}</p>
      ) : records.length === 0 ? (
        <p className="card p-6 text-sm text-ink-muted">
          {isFrench ? 'Aucun contenu pour le moment.' : 'There is no content yet.'}
        </p>
      ) : (
        <div className="space-y-3">
          {records.map((record) => (
            <article key={record.id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 className="font-semibold">{summary(record)}</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    {record.isPublished ? (isFrench ? 'Publié' : 'Published') : (isFrench ? 'Brouillon' : 'Draft')}
                    {' · '}{record.slug}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" className="btn btn-outline" onClick={() => startEdit(record)}>
                    {isFrench ? 'Modifier' : 'Edit'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => void remove(record)}>
                    {isFrench ? 'Supprimer' : 'Delete'}
                  </button>
                </div>
              </div>
              {selected && 'id' in selected && selected.id === record.id && (
                <div className="border-t border-line">{renderEditor()}</div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
