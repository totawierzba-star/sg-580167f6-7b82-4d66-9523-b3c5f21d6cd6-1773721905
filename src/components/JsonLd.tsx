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

interface ArticleSchemaProps {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  url: string;
  author?: {
    "@type": string;
    name: string;
    jobTitle?: string;
    url?: string;
  };
}

export function createArticleSchema({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  url,
  author
}: ArticleSchemaProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": headline,
    "description": description,
    "image": image || "https://rekompensatalot.info/og-image.png",
    "datePublished": datePublished,
    "dateModified": dateModified,
    "url": url,
    "author": author || {
      "@type": "Organization",
      "name": "RekompensataLot.info"
    },
    "publisher": {
      "@type": "Organization",
      "name": "RekompensataLot.info",
      "logo": {
        "@type": "ImageObject",
        "url": "https://rekompensatalot.info/logo.png"
      }
    }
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