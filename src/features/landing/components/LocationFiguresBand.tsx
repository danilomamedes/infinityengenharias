import SpotlightCard from "@/components/react-bits/SpotlightCard";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";

interface LocationFiguresBandProps {
  locationBand: LandingContentDto["locationBand"];
}

export function LocationFiguresBand({ locationBand }: LocationFiguresBandProps) {
  return (
    <section
      id="onde-atuamos"
      className="location-band"
      aria-labelledby="location-heading"
    >
      <div className="page-shell">
        <div className="flex flex-col gap-[var(--space-md)] max-w-[44rem]">
          <h2 id="location-heading">{locationBand.heading}</h2>
          <p className="lead text-muted">{locationBand.lead}</p>
        </div>

        <dl className="figures-grid">
          {locationBand.figures.map((figure) => (
            <SpotlightCard
              key={figure.id}
              className="rb-spotlight-card figure-card"
              spotlightColor="var(--color-accent)"
              intensity={0.14}
              borderGlow={0.55}
              spotlightSize={280}
              grain={0}
            >
              <dt className="visually-hidden">{figure.label}</dt>
              <dd className="m-0 flex flex-col gap-[var(--space-sm)]">
                <span className="figure-value">{figure.value}</span>
                <p className="figure-label">{figure.label}</p>
              </dd>
            </SpotlightCard>
          ))}
        </dl>
      </div>
    </section>
  );
}
