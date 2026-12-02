import { Metadata } from "next";
import HashNavigation from "@/components/HashNavigation";
import { HomeHero, Strip, About, Services, Expertise, Results, Clients, Work, Journey, CtaBand } from "@/components/lr/HomeSections";
import ContactBlock from "@/components/lr/Contact";
import HomeClient from "@/components/lr/HomeClient";


export const metadata: Metadata = {
  title: "BIM & Digital Growth Solutions UK",
  description:
    "Lotus Roots Technologies provides BIM, digital engineering, and business growth solutions for construction and tech-driven companies across the UK.",
  keywords: [
    "BIM",
    "digital engineering",
    "business growth solutions",
    "construction technology",
    "UK BIM services",
    "digital transformation",
  ],
  alternates: {
    canonical: "https://www.thelotusroots.co.uk",
  },
  openGraph: {
    title: "Lotus Roots Technologies | BIM & Digital Growth UK",
    description:
      "Lotus Roots Technologies provides BIM, digital engineering, and business growth solutions for construction and tech-driven companies across the UK.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hash Navigation for scroll-to-section */}
      <HashNavigation />

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Lotus Roots Technologies | BIM & Digital Growth UK",
            "url": "https://www.thelotusroots.co.uk",
            "description": "Lotus Roots Technologies provides BIM, digital engineering, and business growth solutions for construction and tech-driven companies across the UK.",
            "inLanguage": "en-GB",
            "isPartOf": {
              "@type": "WebSite",
              "url": "https://www.thelotusroots.co.uk"
            },
            "about": {
              "@id": "https://www.thelotusroots.co.uk/#organization"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Services by Lotus Roots Technologies",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "url": "https://www.thelotusroots.co.uk/technology-development", "name": "Technology Development" },
              { "@type": "ListItem", "position": 2, "url": "https://www.thelotusroots.co.uk/digital-engineering", "name": "Digital Engineering" },
              { "@type": "ListItem", "position": 3, "url": "https://www.thelotusroots.co.uk/digital-business", "name": "Digital Business" },
              { "@type": "ListItem", "position": 4, "url": "https://www.thelotusroots.co.uk/digital-security", "name": "Digital Security" },
              { "@type": "ListItem", "position": 5, "url": "https://www.thelotusroots.co.uk/talent-capability-building", "name": "Talent & Capability Building" }
            ]
          })
        }}
      />

      <span id="top" />
      <HomeHero />
      <Strip />
      <About />
      <Services />
      <Expertise />
      <Results />
      <Clients />
      <Work />
      <Journey />
      <CtaBand />
      <ContactBlock />
      <HomeClient />
    </>
  );
}
