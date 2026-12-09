import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPageContent from "@/components/website/contact/ContactPageContent";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Our Agency | Digital Raiz",
  description: "Get in touch with our experts in Hyderabad for a free consultation regarding SEO, digital marketing, or app development.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Our Agency | Digital Raiz",
    description: "Get in touch with our experts in Hyderabad for a free consultation regarding SEO, digital marketing, or app development.",
    url: `${SITE_URL}/contact`,
    siteName: "Digital Raiz",
    locale: "en_US",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow bg-white">
        <ContactPageContent />
      </main>
      <Footer />
    </div>
  );
}
