import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Script from "next/script";
import { getHubSpotPortalId } from "@/lib/hubspot";

const delight = localFont({
  src: [
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/Delight/Web-TT/Delight-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-delight",
});

const playfairDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/Playfair_Display/PlayfairDisplay-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Playfair_Display/PlayfairDisplay-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  title: "McCollins Media | Creative Digital Solutions",
  description: "Next-generation creative agency building immersive web experiences.",
};

import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hubSpotPortalId = getHubSpotPortalId();
  const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();

  return (
    <html lang="en" className={`${delight.variable} ${playfairDisplay.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceSchema),
          }}
        />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KK6CH2S"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KK6CH2S');
          `}
        </Script>
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
        <WhatsAppBubble />
        {hubSpotPortalId ? (
          <Script
            id="hs-script-loader"
            src={`https://js.hs-scripts.com/${hubSpotPortalId}.js`}
            strategy="afterInteractive"
          />
        ) : null}
        {clarityProjectId ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", ${JSON.stringify(clarityProjectId)});
            `}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
