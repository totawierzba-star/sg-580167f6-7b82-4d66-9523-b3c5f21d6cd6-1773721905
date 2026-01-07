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
    "name": "RekompensataLot.info",
    "url": "https://rekompensatalot.info",
    "logo": "https://rekompensatalot.info/og-image.png",
    "description": "Portal informacyjny o prawach pasażerów lotniczych w Polsce - odszkodowania, rekompensaty i zwroty za anulowane lub przesunięte loty.",
    "sameAs": [
      "https://claimwinger.com/pl"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "availableLanguage": ["Polish"]
    }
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
  headline,
  description,
  datePublished,
  dateModified,
  url
}: {
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": headline,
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

export function createBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function createWebPageSchema({
  title,
  description,
  url,
  datePublished,
  dateModified
}: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": url,
    "inLanguage": "pl-PL",
    "isPartOf": {
      "@type": "WebSite",
      "name": "RekompensataLot.info",
      "url": "https://rekompensatalot.info"
    },
    ...(datePublished && { "datePublished": datePublished }),
    ...(dateModified && { "dateModified": dateModified })
  };
}