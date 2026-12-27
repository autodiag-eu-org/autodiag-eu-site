interface FaqItem {
  q: string;
  a: string;
}

export type { FaqItem };

/** Les textes sont écrits comme du JSX : « &apos; » doit redevenir une apostrophe dans les données lues par Google. */
const decode = (t: string) => t.replace(/&apos;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: decode(item.q),
      acceptedAnswer: {
        "@type": "Answer",
        text: decode(item.a),
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
