type JsonLdProps = {
  /** Empty (null) means "nothing to add", the component then shows nothing. */
  data: Record<string, unknown> | null;
};

/** Adds hidden data that helps Google understand the page (business, FAQ, service). Visitors do not see it. */
export default function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;

  // "<" is replaced so that text inside the data can never close the script tag by accident.
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
