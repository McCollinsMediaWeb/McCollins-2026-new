import HomeClient from "./page-client";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Digital Marketing Agency in Dubai | McCollins Media",
  description: "McCollins Media, best digital marketing agency in Dubai, UAE. Company with Innovative strategies, expert solutions, and measurable results. Contact Now!",
  alternates: {
    canonical: "https://mccollinsmedia.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "McCollins Media",
  url: "https://mccollinsmedia.com",
  email: "info@mccollinsmedia.com",
  telephone: "+971 55 956 4135",
  address: {
    "@type": "PostalAddress",
    streetAddress: "G04, Loft Office 2, Entrance C, Dubai Media City",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: [
    "https://www.instagram.com/mccollinsmedia/?hl=en",
    "https://www.linkedin.com/company/mccollins-media/",
    "https://www.facebook.com/mccollinsmedia/",
    "https://www.tiktok.com/mccollinsmedia",
    "https://www.x.com/@mccollinsmedia",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
      <HomeClient />
    </>
  );
}
