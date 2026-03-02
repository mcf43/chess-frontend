"use client";

import BannerSection from "../components/Layout/BannerSection";
import NewsSection from "../components/Layout/NewsSection";
import TopPlayerSection from "../components/Layout/TopPlayerSection";
import PartnerSection from "../components/Layout/Partners";
import SocialIcons from "@/components/ScrollIcons";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-2">
      <BannerSection />

      {/* News Section */}
      <div className="container mx-auto py-6">
        <NewsSection />
      </div>

      {/* Top Players Section */}
      <div className="container mx-auto py-6">
        <TopPlayerSection />
      </div>
      <div className="py-6 bg-blue-600/10">
        <PartnerSection />
      </div>
      <SocialIcons />
    </div>
  );
}
