import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollRuler } from "@/components/layout/scroll-ruler";
import { BentoFeatures } from "@/components/sections/bento-features";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallFaq } from "@/components/sections/install-faq";
import { ProtonSpotlight } from "@/components/sections/proton-spotlight";
import { ScreenshotTour } from "@/components/sections/screenshot-tour";
import { SupportedGames } from "@/components/sections/supported-games";
import { DEFAULT_RELEASE_SUMMARY, getLiveReleaseSummary } from "@/lib/releases";

async function LiveHero() {
  const releases = await getLiveReleaseSummary();
  return <HeroSection releases={releases} />;
}

async function LiveProtonSpotlight() {
  const releases = await getLiveReleaseSummary();
  return <ProtonSpotlight releases={releases} />;
}

async function LiveInstallFaq() {
  const releases = await getLiveReleaseSummary();
  return <InstallFaq releases={releases} />;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex flex-1 flex-col xl:pr-[60px]">
        <main className="flex-1">
          <Suspense
            fallback={<HeroSection releases={DEFAULT_RELEASE_SUMMARY} />}
          >
            <LiveHero />
          </Suspense>
          <ScreenshotTour />
          <BentoFeatures />
          <SupportedGames />
          <Suspense
            fallback={<ProtonSpotlight releases={DEFAULT_RELEASE_SUMMARY} />}
          >
            <LiveProtonSpotlight />
          </Suspense>
          <Suspense
            fallback={<InstallFaq releases={DEFAULT_RELEASE_SUMMARY} />}
          >
            <LiveInstallFaq />
          </Suspense>
        </main>
        <Footer />
      </div>
      <ScrollRuler />
    </>
  );
}
