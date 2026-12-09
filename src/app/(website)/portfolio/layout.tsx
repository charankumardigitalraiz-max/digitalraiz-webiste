import type { Metadata } from "next";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Portfolio | Web, Mobile & Digital Solutions | Digital Raiz",
  description:
    "Explore Digital Raiz's portfolio of custom web applications, mobile apps, enterprise software, and digital marketing projects.",
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
  openGraph: {
    title: "Our Portfolio | Digital Raiz",
    description:
      "Explore Digital Raiz's portfolio of custom web applications, mobile apps, enterprise software, and digital marketing projects.",
    url: `${SITE_URL}/portfolio`,
    siteName: "Digital Raiz",
    locale: "en_US",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
