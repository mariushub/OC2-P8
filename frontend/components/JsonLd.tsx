/**
 * Adds structured data (JSON-LD) to the page for search engines.
 * `<` is escaped so that text coming from the API cannot close the script tag (XSS).
 * @param data - schema.org object, see `lib/structured-data.ts`
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
