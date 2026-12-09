import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCtaBanner from "@/components/ServiceCtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import InfluencerMarketingHero from "@/components/website/influencer-marketing/InfluencerMarketingHero";
import InfluencerPlatformTicker from "@/components/website/influencer-marketing/InfluencerPlatformTicker";
import InfluencerServicesGrid from "@/components/website/influencer-marketing/InfluencerServicesGrid";
import InfluencerCreatorTiers from "@/components/website/influencer-marketing/InfluencerCreatorTiers";
import InfluencerCampaignWorkflow from "@/components/website/influencer-marketing/InfluencerCampaignWorkflow";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Influencer Marketing Agency & Creator Campaigns | Digital Raiz",
  description:
    "Scale your brand reach and sales with data-driven influencer marketing, creator matchmaking, UGC reels, and measurable ROAS campaigns by Digital Raiz.",
  alternates: {
    canonical: `${SITE_URL}/influencer-marketing`,
  },
  openGraph: {
    title: "Influencer Marketing Agency & Creator Campaigns | Digital Raiz",
    description:
      "Scale your brand reach and sales with data-driven influencer marketing, creator matchmaking, UGC reels, and measurable ROAS campaigns by Digital Raiz.",
    url: `${SITE_URL}/influencer-marketing`,
    siteName: "Digital Raiz",
    locale: "en_US",
    type: "website",
  },
};

export default function InfluencerMarketingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-800 lg:pr-[80px]">
      <Header />

      <main className="flex-grow">
        <InfluencerMarketingHero />

        <ScrollReveal direction="up" delay={50}>
          <InfluencerPlatformTicker />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <InfluencerServicesGrid />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <InfluencerCreatorTiers />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={150}>
          <InfluencerCampaignWorkflow />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={150}>
          <ServiceCtaBanner
            badge="Influencer Campaign Growth"
            title="Ready to Scale Your Brand with Top Creator Influencers?"
            description="UGC Reels • Creator Matchmaking • Multi-Platform Campaign Strategy in Hyderabad"
          />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
