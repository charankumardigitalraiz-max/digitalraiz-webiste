import type { Metadata } from "next";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Hyderabad | Digital Raiz",
  description:
    "Digital Raiz provides digital marketing services in Hyderabad, including SEO, social media marketing, Google Ads, content marketing and lead generation for growing businesses.",
  keywords:
    "digital marketing services in hyderabad, digital marketing company in hyderabad, digital marketing agency in hyderabad, online marketing services in hyderabad, internet marketing services in hyderabad, digital marketing agency hyderabad, seo services in hyderabad, social media marketing services in hyderabad, google ads services in hyderabad, performance marketing services in hyderabad, lead generation services in hyderabad, content marketing services in hyderabad",
  alternates: {
    canonical: `${SITE_URL}/digital-marketing-services-in-hyderabad`,
  },
  openGraph: {
    title: "Digital Marketing Services in Hyderabad | Digital Raiz",
    description:
      "Digital Raiz provides digital marketing services in Hyderabad, including SEO, social media marketing, Google Ads, content marketing and lead generation for growing businesses.",
    url: `${SITE_URL}/digital-marketing-services-in-hyderabad`,
    siteName: "Digital Raiz",
    locale: "en_US",
    type: "website",
  },
};

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
