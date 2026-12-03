/** Props of {@link JsonLd}. */
export type JsonLdProps = {
  /** schema.org object, built with the functions of `lib/structured-data.ts`. */
  data: object;
};

/**
 * Adds structured data (JSON-LD) to the page for search engines.
 * `<` is escaped so that text coming from the API cannot close the script tag (XSS).
 *
 * @example
 * <JsonLd data={getPropertySchema(property)} />
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
