import type { Metadata } from "next";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "IT Services in Hyderabad | DigitalRaiz",
  description:
    "Explore IT services in Hyderabad from DigitalRaiz, including SAP, Salesforce, AI, cloud, cybersecurity, software development, web, mobile, and digital marketing solutions.",
  keywords: [
    "IT services in Hyderabad",
    "IT company in Hyderabad",
    "software company in Hyderabad",
    "IT service provider in Hyderabad",
    "software development services Hyderabad",
    "IT consulting services Hyderabad",
  ],
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "IT Services in Hyderabad | DigitalRaiz",
    description:
      "Explore IT services in Hyderabad from DigitalRaiz, including SAP, Salesforce, AI, cloud, cybersecurity, software development, web, mobile, and digital marketing solutions.",
    url: `${SITE_URL}/services`,
    siteName: "DigitalRaiz",
    locale: "en_US",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
