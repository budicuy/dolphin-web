import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { BentoFeatures } from "@/components/sections/bento-features";
import { FinalCta } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallFaq } from "@/components/sections/install-faq";
import { ScreenshotTour } from "@/components/sections/screenshot-tour";
import { SupportedGames } from "@/components/sections/supported-games";
import { DEFAULT_RELEASE_SUMMARY, getLiveReleaseSummary } from "@/lib/releases";

async function LiveHero() {
  const releases = await getLiveReleaseSummary();
  return <HeroSection releases={releases} />;
}

async function LiveInstallFaq() {
  const releases = await getLiveReleaseSummary();
  return <InstallFaq releases={releases} />;
}

async function LiveFinalCta() {
  const releases = await getLiveReleaseSummary();
  return <FinalCta releases={releases} />;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<HeroSection releases={DEFAULT_RELEASE_SUMMARY} />}>
          <LiveHero />
        </Suspense>
        <ScreenshotTour />
        <BentoFeatures />
        <SupportedGames />
        <Suspense fallback={<InstallFaq releases={DEFAULT_RELEASE_SUMMARY} />}>
          <LiveInstallFaq />
        </Suspense>
        <Suspense fallback={<FinalCta releases={DEFAULT_RELEASE_SUMMARY} />}>
          <LiveFinalCta />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
