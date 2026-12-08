import { Metadata } from "next";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Digital Marketing & Technology Insights Blog | Digital Raiz",
  description:
    "Explore latest articles, growth playbooks, technical tutorials, and digital marketing insights from Digital Raiz experts in Hyderabad.",
  keywords: [
    "digital marketing blog",
    "seo insights hyderabad",
    "web development tutorials",
    "mobile app development blog",
    "digital raiz blog"
  ],
  alternates: {
    canonical: `${SITE_URL}/insights/blog`
  },
  openGraph: {
    title: "Digital Marketing & Technology Insights Blog | Digital Raiz",
    description:
      "Explore latest articles, growth playbooks, technical tutorials, and digital marketing insights from Digital Raiz experts in Hyderabad.",
    url: `${SITE_URL}/insights/blog`,
    siteName: "Digital Raiz",
    type: "website"
  }
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
