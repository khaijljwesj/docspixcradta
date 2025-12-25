import { Helmet } from "react-helmet";

interface StructuredDataProps {
  type: "Article" | "TechArticle" | "WebPage" | "FAQPage" | "Organization";
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  image?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

const StructuredData = ({
  type,
  title,
  description,
  url,
  datePublished = "2024-01-01",
  dateModified = "2024-12-25",
  author = "PixCraft AI",
  image = "https://i.imgur.com/NtsmLV8.png",
  faqs,
}: StructuredDataProps) => {
  const baseUrl = "https://pixcraftai.com";

  const getStructuredData = () => {
    const organization = {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "PixCraft AI",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: image,
      },
      sameAs: [
        "https://twitter.com/PixCraftAI",
      ],
    };

    const website = {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "PixCraft AI",
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    };

    if (type === "FAQPage" && faqs) {
      return {
        "@context": "https://schema.org",
        "@graph": [
          organization,
          website,
          {
            "@type": "FAQPage",
            "@id": `${baseUrl}${url}/#faqpage`,
            url: `${baseUrl}${url}`,
            name: title,
            description: description,
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ],
      };
    }

    if (type === "Organization") {
      return {
        "@context": "https://schema.org",
        "@graph": [organization, website],
      };
    }

    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        website,
        {
          "@type": type,
          "@id": `${baseUrl}${url}/#${type.toLowerCase()}`,
          url: `${baseUrl}${url}`,
          name: title,
          headline: title,
          description: description,
          image: {
            "@type": "ImageObject",
            url: image,
          },
          datePublished: datePublished,
          dateModified: dateModified,
          author: {
            "@type": "Organization",
            name: author,
          },
          publisher: {
            "@id": `${baseUrl}/#organization`,
          },
          isPartOf: {
            "@id": `${baseUrl}/#website`,
          },
          inLanguage: "en-US",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${baseUrl}${url}`,
          },
        },
      ],
    };
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(getStructuredData())}
      </script>
    </Helmet>
  );
};

export default StructuredData;
