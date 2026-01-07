import Head from "next/head";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </Head>
  );
}

export function createOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "RekompensataLot.pl",
    "url": "https://rekompensatalot.pl",
    "logo": "https://rekompensatalot.pl/og-image.png",
    "description": "Portal informacyjny o prawach pasażerów lotniczych w Polsce - odszkodowania, rekompensaty i zwroty za anulowane lub przesunięte loty.",
    "sameAs": [
      "https://claimwinger.com/pl"
    ]
  };
}

export function createFAQSchema(questions: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": answer
      }
    }))
  };
}

export function createArticleSchema({
  title,
  description,
  datePublished,
  dateModified,
  url
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "datePublished": datePublished,
    "dateModified": dateModified,
    "author": {
      "@type": "Organization",
      "name": "RekompensataLot.pl"
    },
    "publisher": {
      "@type": "Organization",
      "name": "RekompensataLot.pl",
      "logo": {
        "@type": "ImageObject",
        "url": "https://rekompensatalot.pl/og-image.png"
      }
    },
    "url": url
  };
}