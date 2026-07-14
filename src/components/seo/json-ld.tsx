type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Emits a JSON-LD structured-data block. `<` is escaped so payload content
 * can never terminate the script element.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
