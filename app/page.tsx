import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollRuler } from "@/components/layout/scroll-ruler";
import { BentoFeatures } from "@/components/sections/bento-features";
import { ChangelogSection } from "@/components/sections/changelog-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HudSpotlight } from "@/components/sections/hud-spotlight";
import { InstallFaq } from "@/components/sections/install-faq";
import { ProtonSpotlight } from "@/components/sections/proton-spotlight";
import { ScreenshotTour } from "@/components/sections/screenshot-tour";
import { LogoWarpController } from "@/components/ui/logo-warp-controller";
import {
  DEFAULT_CHANGELOG_PAGE,
  DEFAULT_RELEASE_SUMMARY,
  getLiveChangelogPage,
  getLiveReleaseSummary,
} from "@/lib/releases";

async function LiveHero() {
  const releases = await getLiveReleaseSummary();
  return <HeroSection releases={releases} />;
}

async function LiveInstallFaq() {
  const [releases, initialPage] = await Promise.all([
    getLiveReleaseSummary(),
    getLiveChangelogPage(1),
  ]);
  return (
    <InstallFaq
      releases={releases}
      changelogSlot={<ChangelogSection initialPage={initialPage} embedded />}
    />
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex flex-1 flex-col pt-[49px] xl:pr-[42px]">
        <main className="flex-1">
          <Suspense
            fallback={<HeroSection releases={DEFAULT_RELEASE_SUMMARY} />}
          >
            <LiveHero />
          </Suspense>
          <ScreenshotTour />
          <BentoFeatures />
          <ProtonSpotlight />
          <HudSpotlight />
          <Suspense
            fallback={
              <InstallFaq
                releases={DEFAULT_RELEASE_SUMMARY}
                changelogSlot={
                  <ChangelogSection
                    initialPage={DEFAULT_CHANGELOG_PAGE}
                    embedded
                  />
                }
              />
            }
          >
            <LiveInstallFaq />
          </Suspense>
        </main>
        <Footer />
      </div>
      <ScrollRuler />
      <LogoWarpController />
    </>
  );
}
