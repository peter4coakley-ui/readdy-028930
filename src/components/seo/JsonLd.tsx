import { useEffect } from 'react';

interface JsonLdProps {
  data: Record<string, unknown>;
  /** Optional explicit id so several schema blocks can coexist on one page. */
  id?: string;
}

function schemaSlug(data: Record<string, unknown>): string {
  const rawType = data['@type'];
  const type = Array.isArray(rawType) ? rawType[0] : rawType;
  return String(type ?? 'schema')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}

/**
 * Injects a Schema.org JSON-LD script into the document head, keyed by schema
 * type so stale schema cannot accumulate and separate blocks can coexist.
 */
export default function JsonLd({ data, id }: JsonLdProps) {
  useEffect(() => {
    const scriptId = id ?? `seo-jsonld-${schemaSlug(data)}`;
    document.getElementById(scriptId)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = scriptId;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [data, id]);

  return null;
}