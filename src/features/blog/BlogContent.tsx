import Image from 'next/image';
import type { ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*')) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={key++} className="rounded bg-surface px-1.5 py-0.5 text-[0.9em]">{token.slice(1, -1)}</code>);
    } else {
      parts.push(
        <a
          key={key++}
          href={match[3] ?? '#'}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
        >
          {match[2] ?? ''}
        </a>,
      );
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function parseImage(line: string): { alt: string; url: string } | null {
  const match = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)$/);
  return match ? { alt: match[1] ?? '', url: match[2] ?? '' } : null;
}

export function BlogContent({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="blog-prose">
      {blocks.map((block, index) => {
        const lines = block.split('\n');
        const image = lines.length === 1 ? parseImage(lines[0] ?? '') : null;
        if (image) {
          return (
            <figure key={index} className="my-12">
              <Image
                src={image.url}
                alt={image.alt}
                width={1440}
                height={960}
                unoptimized
                className="h-auto max-h-[42rem] w-full rounded-panel border border-line bg-surface object-contain"
              />
              {image.alt && <figcaption className="mt-3 text-center text-sm text-ink-muted">{image.alt}</figcaption>}
            </figure>
          );
        }

        const heading = block.match(/^(#{1,3})\s+(.+)$/);
        if (heading) {
          const text = renderInline(heading[2] ?? '');
          if ((heading[1]?.length ?? 0) === 1) return <h2 key={index} className="h2 !mt-14 !mb-5">{text}</h2>;
          if ((heading[1]?.length ?? 0) === 2) return <h3 key={index} className="h3 !mt-10 !mb-4">{text}</h3>;
          return <h4 key={index} className="mb-3 mt-8 text-lg font-semibold">{text}</h4>;
        }

        const listItems = lines.map((line) => line.match(/^\s*[-*]\s+(.+)$/));
        if (listItems.length > 0 && listItems.every(Boolean)) {
          return (
            <ul key={index} className="my-6 list-disc space-y-2 pl-6">
              {listItems.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item?.[1] ?? '')}</li>)}
            </ul>
          );
        }

        return (
          <p key={index}>
            {lines.map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && <br />}
                {renderInline(line)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
