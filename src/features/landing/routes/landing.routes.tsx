import { MastheadNav } from "@/features/landing/components/MastheadNav";
import { HeroPoster } from "@/features/landing/components/HeroPoster";
import { LocationFiguresBand } from "@/features/landing/components/LocationFiguresBand";
import { ServicesFeatureStack } from "@/features/landing/components/ServicesFeatureStack";
import { InstallmentPlanner } from "@/features/landing/components/InstallmentPlanner";
import { TrajectoryRows } from "@/features/landing/components/TrajectoryRows";
import { StatementFooter } from "@/features/landing/components/StatementFooter";
import { WhatsAppWidget } from "@/features/landing/components/WhatsAppWidget";
import { useLenisScroll } from "@/features/landing/hooks/useLenisScroll";
import { getLandingContent } from "@/features/landing/services/landingContent.api";

export function LandingPage() {
  useLenisScroll();
  const content = getLandingContent();

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <MastheadNav
        brand={content.brand}
        navigation={content.navigation}
        contact={content.contact}
      />
      <main id="main">
        <HeroPoster
          hero={content.hero}
          whatsappQuoteUrl={content.contact.whatsappQuoteUrl}
        />
        <LocationFiguresBand locationBand={content.locationBand} />
        <ServicesFeatureStack
          servicesSection={content.servicesSection}
          whatsappQuoteUrl={content.contact.whatsappQuoteUrl}
        />
        <InstallmentPlanner
          paymentSection={content.paymentSection}
          whatsappQuoteUrl={content.contact.whatsappQuoteUrl}
        />
        <TrajectoryRows trajectorySection={content.trajectorySection} />
      </main>
      <StatementFooter brand={content.brand} contact={content.contact} />
      <WhatsAppWidget widget={content.whatsappWidget} />
    </div>
  );
}

export default LandingPage;
