import { invitation } from "@/data/invitation";
import SiteLayout from "@/components/layout/SiteLayout";
import OpeningScreen from "@/components/invitation/OpeningScreen";
import CoupleSection from "@/components/invitation/CoupleSection";
import CountdownSection from "@/components/invitation/CountdownSection";
import VenueSection from "@/components/invitation/VenueSection";
import WeddingSectionSeparator from "@/components/ui/WeddingSectionSeparator";
import ClosingSection from "@/components/invitation/ClosingSection";

export default function Home() {
  return (
    <SiteLayout>
      <main>
      <OpeningScreen data={invitation} />
      <WeddingSectionSeparator />
      <CoupleSection data={invitation} />
      <WeddingSectionSeparator />
      <CountdownSection />
      <WeddingSectionSeparator />
      <VenueSection data={invitation} />
      </main>
    </SiteLayout>
  );
}
